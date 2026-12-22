from unittest.mock import patch

from django.core.cache import cache
from django.test import RequestFactory
from redis.exceptions import ConnectionError

from catalog.context_processors import categories
from catalog.models import Review

from .test_catalog import CatalogTestCase


class CacheTests(CatalogTestCase):
    def setUp(self):
        cache.clear()
        self.url = self.laptop.get_absolute_url()

    def test_menu_reuses_prefetched_children(self):
        categories(RequestFactory().get("/"))
        with self.assertNumQueries(0):
            roots = categories(RequestFactory().get("/"))["menu_categories"]
            self.assertTrue(any(list(root.children.all()) for root in roots))

    def test_price_and_category_refresh(self):
        self.client.get(self.url)
        self.laptop.price = 777
        self.laptop.save()
        self.laptops.name = "Обновлено"
        self.laptops.save()
        response = self.client.get(self.url)
        self.assertContains(response, "Обновлено")
        self.assertEqual(response.context["product"].price, 777)

    def test_review_refreshes_rating(self):
        self.client.get(self.url)
        Review.objects.create(product=self.laptop, author=self.user, rating=5, is_published=True)
        self.assertEqual(self.client.get(self.url).context["product"].rating, 5)

    def test_no_redis(self):
        with patch("catalog.cache.cache.get_or_set", side_effect=ConnectionError):
            self.assertContains(self.client.get(self.url), self.laptop.name)
