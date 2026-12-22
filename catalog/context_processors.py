from django.db.models import Exists, OuterRef, Prefetch

from .cache import cached
from .models import Category


def categories(request):
    """Меню и фильтр используют одно дерево категорий в пределах запроса."""
    if not hasattr(request, "catalog_roots"):
        request.catalog_roots = cached("menu", load_menu)
    return {"menu_categories": request.catalog_roots}


def load_menu():
    children = Category.objects.annotate(
        has_children=Exists(Category.objects.filter(parent_id=OuterRef("pk")))
    )
    return list(
        Category.objects.filter(parent__isnull=True).prefetch_related(
            Prefetch("children", queryset=children)
        )
    )
