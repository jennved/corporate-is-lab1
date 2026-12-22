import logging

from rest_framework import viewsets

from .models import Department, Employee
from .permissions import StrictDjangoModelPermissions
from .serializers import DepartmentSerializer, EmployeeSerializer

logger = logging.getLogger(__name__)


class EmployeeViewSet(viewsets.ModelViewSet):
    queryset = Employee.objects.select_related("department").order_by("full_name", "pk")
    serializer_class = EmployeeSerializer
    permission_classes = [StrictDjangoModelPermissions]

    def perform_create(self, serializer):
        employee = serializer.save()
        logger.info("Создан сотрудник id=%s, пользователь=%s", employee.pk, self.request.user)

    def perform_destroy(self, instance):
        pk = instance.pk
        instance.delete()
        logger.warning("Удалён сотрудник id=%s, пользователь=%s", pk, self.request.user)


class DepartmentViewSet(viewsets.ModelViewSet):
    queryset = Department.objects.order_by("name", "pk")
    serializer_class = DepartmentSerializer
    permission_classes = [StrictDjangoModelPermissions]
