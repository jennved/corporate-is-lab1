from django.contrib.auth import get_user_model
from django.test import TestCase

from employees.models import Employee


class UserTests(TestCase):
    def test_employee_link(self):
        employee = Employee.objects.create(
            full_name="Иван Орлов", position="Менеджер", hired_at="2025-03-05"
        )
        user = get_user_model().objects.create_user("test", employee=employee)
        self.assertEqual(employee.user, user)
        employee.delete()
        user.refresh_from_db()
        self.assertIsNone(user.employee_id)
