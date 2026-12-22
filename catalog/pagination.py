from django.db.models import Sum
from rest_framework.pagination import PageNumberPagination

from .models import Product


class CatalogPagination(PageNumberPagination):
    def get_paginated_response(self, data):
        response = super().get_paginated_response(data)
        query = self.request.query_params.get("q", "").strip()
        suggestion = None
        if query and not self.page.paginator.count:
            suggestion = (
                Product.objects.active().similar_to(query).values_list("name", flat=True).first()
            )
        response.data["suggestion"] = suggestion
        if self.request.query_params.get("category"):
            total = self.page.paginator.object_list.aggregate(total=Sum("price", default=0))
            response.data["category_total"] = format(total["total"], ".2f")
        return response

    def get_paginated_response_schema(self, schema):
        result = super().get_paginated_response_schema(schema)
        result["properties"]["suggestion"] = {"type": "string", "nullable": True}
        result["properties"]["category_total"] = {"type": "string", "format": "decimal"}
        return result
