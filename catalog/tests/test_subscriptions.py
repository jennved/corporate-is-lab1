from django.core import mail
from django.urls import reverse

from catalog.services import subscribe

from .test_catalog import CatalogTestCase


class SubscriptionTests(CatalogTestCase):
    def setUp(self):
        self.laptop.stock = 0
        self.laptop.save()
        self.url = reverse("catalog:subscribe", args=[self.laptop.slug])

    def test_guest_duplicate(self):
        self.assertContains(
            self.client.get(self.laptop.get_absolute_url()), "Сообщить о поступлении"
        )
        for email in ["A@example.com", "a@example.com"]:
            self.client.post(self.url, {"email": email})
        self.assertEqual(self.laptop.subscriptions.count(), 1)

    def test_only_zero_to_positive(self):
        for email in ["a@example.com", "b@example.com"]:
            subscribe(self.laptop, email)
        with self.captureOnCommitCallbacks(execute=True):
            self.laptop.stock = 5
            self.laptop.save()
            self.assertEqual(len(mail.outbox), 0)
        self.assertEqual(len(mail.outbox), 2)
        self.assertIn(self.laptop.get_absolute_url(), mail.outbox[0].body)
        self.assertFalse(self.laptop.subscriptions.filter(sent_at__isnull=True).exists())
        self.laptop.subscriptions.create(email="other@example.com")
        with self.captureOnCommitCallbacks(execute=True):
            self.laptop.stock = 6
            self.laptop.save()
        self.assertEqual(len(mail.outbox), 2)

    def test_reject_invalid_or_available(self):
        self.client.post(self.url, {"email": "bad"})
        self.laptop.stock = 1
        self.laptop.save()
        self.client.post(self.url, {"email": "a@example.com"})
        self.assertFalse(self.laptop.subscriptions.exists())
