from io import StringIO

from django.core.management import call_command
from django.test import TestCase


class SchemaTests(TestCase):
    def test_openapi_contract(self):
        output = StringIO()
        call_command("spectacular", "--validate", "--fail-on-warn", stdout=output)
        self.assertIn("/api/catalog/products/{slug}/reviews/", output.getvalue())
