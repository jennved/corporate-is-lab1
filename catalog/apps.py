from django.apps import AppConfig


class CatalogConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "catalog"

    def ready(self):
        from django.db.models.signals import post_delete, post_save

        from .cache import invalidate
        from .models import Category, Product, Review

        for model in (Product, Category, Review):
            post_save.connect(invalidate, sender=model)
            post_delete.connect(invalidate, sender=model)
