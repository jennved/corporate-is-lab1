from django.contrib.auth.models import User
from django.test import TestCase
from django.urls import reverse

from .models import Employee


class EmployeeAdminTests(TestCase):
    def test_create_employee(self):
        self.client.force_login(User.objects.create_superuser("tester"))
        response = self.client.post(reverse("admin:employees_employee_add"), {
            "full_name": "Анна Соколова",
            "position": "Аналитик",
            "hired_at": "2024-06-10",
        })
        self.assertRedirects(response, reverse("admin:employees_employee_changelist"))
        self.assertEqual(str(Employee.objects.get()), "Анна Соколова")
