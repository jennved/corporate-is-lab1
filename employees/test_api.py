from django.contrib.auth import get_user_model
from rest_framework.test import APITestCase

from .models import Department, Employee


class DirectoryTests(APITestCase):
    def setUp(self):
        self.client.force_authenticate(get_user_model().objects.create_superuser("directory_admin"))

    def test_department_and_employee_lifecycle(self):
        departments = "/api/departments/"
        employees = "/api/employees/"
        result = self.client.post(departments, {"name": "Продажи"}, format="json")
        self.assertEqual(result.status_code, 201)
        pk = result.data["id"]
        department = f"{departments}{pk}/"
        self.assertEqual(self.client.get(departments).data["results"], [result.data])
        self.assertEqual(self.client.get(department).data, result.data)
        update = self.client.patch(department, {"name": "Сбыт"}, format="json")
        self.assertEqual(update.data["name"], "Сбыт")

        data = {
            "full_name": "Иванова Анна",
            "position": "Менеджер",
            "hired_at": "2026-09-15",
            "department": pk,
        }
        created = self.client.post(employees, data, format="json")
        self.assertEqual(created.status_code, 201)
        employee = f"{employees}{created.data['id']}/"
        self.assertEqual(self.client.get(employees).data["results"], [created.data])
        self.assertEqual(self.client.get(employee).data["department"], pk)
        patch = self.client.patch(employee, {"position": "Руководитель"}, format="json")
        self.assertEqual(patch.status_code, 200)
        self.assertEqual(self.client.get(employee).data["position"], "Руководитель")
        self.assertEqual(self.client.delete(department).status_code, 204)
        self.assertIsNone(self.client.get(employee).data["department"])
        self.assertEqual(self.client.post(employees, data, format="json").status_code, 400)
        self.assertEqual(self.client.delete(employee).status_code, 204)
        self.assertEqual(self.client.get(employee).status_code, 404)

    def test_list_loads_department_names_in_two_queries(self):
        department = Department.objects.create(name="Финансы")
        for index in range(3):
            Employee.objects.create(
                full_name=f"Сотрудник {index}",
                position="Аналитик",
                hired_at="2026-09-01",
                department=department if index else None,
            )
        with self.assertNumQueries(2):
            response = self.client.get("/api/employees/", HTTP_ACCEPT="application/json")
        self.assertEqual(
            [row["department_name"] for row in response.data["results"]],
            [None, "Финансы", "Финансы"],
        )
