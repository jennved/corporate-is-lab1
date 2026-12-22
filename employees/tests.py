from django.contrib.auth import get_user_model
from django.test import TestCase
from django.urls import reverse

from .models import Department, Employee


class EmployeeAdminTests(TestCase):
    def test_create_employee(self):
        self.client.force_login(get_user_model().objects.create_superuser("tester"))
        response = self.client.post(
            reverse("admin:employees_employee_add"),
            {
                "full_name": "Анна Соколова",
                "position": "Аналитик",
                "hired_at": "2024-06-10",
            },
        )
        self.assertRedirects(response, reverse("admin:employees_employee_changelist"))
        self.assertEqual(str(Employee.objects.get()), "Анна Соколова")


class DepartmentTests(TestCase):
    def test_removing_department_preserves_employee(self):
        department = Department.objects.create(name="Продажи")
        employee = Employee.objects.create(
            full_name="Иван Орлов",
            position="Менеджер",
            hired_at="2025-03-05",
            department=department,
        )
        self.assertEqual(department.employees.get(), employee)
        department.delete()
        employee.refresh_from_db()
        self.assertIsNone(employee.department_id)
