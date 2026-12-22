from django.db.models import Exists, OuterRef, Prefetch

from .models import Category


def categories(request):
    """Меню и фильтр используют одно дерево категорий в пределах запроса."""
    if not hasattr(request, "catalog_roots"):
        children = Category.objects.annotate(
            has_children=Exists(Category.objects.filter(parent_id=OuterRef("pk")))
        )
        request.catalog_roots = Category.objects.filter(parent__isnull=True).prefetch_related(
            Prefetch("children", queryset=children)
        )
    return {"menu_categories": request.catalog_roots}
