from django.middleware.csrf import get_token
from django.urls import path
from drf_spectacular.utils import extend_schema
from rest_framework import permissions, serializers
from rest_framework.authentication import SessionAuthentication
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.exceptions import TokenError
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer, TokenRefreshSerializer
from rest_framework_simplejwt.settings import api_settings

COOKIE = "shop-refresh"
PATH = "/api/auth/"


class AccessSerializer(serializers.Serializer):
    access = serializers.CharField()


class CsrfSerializer(serializers.Serializer):
    csrf = serializers.CharField()
    has_refresh = serializers.BooleanField()


class CredentialsSerializer(serializers.Serializer):
    username = serializers.CharField()
    password = serializers.CharField(trim_whitespace=False, write_only=True)


class CookieView(APIView):
    permission_classes = [permissions.AllowAny]
    authentication_classes = []

    def get_authenticate_header(self, request):
        return "Bearer"

    def check_permissions(self, request):
        super().check_permissions(request)
        SessionAuthentication().enforce_csrf(request)


class CsrfView(CookieView):
    @extend_schema(responses=CsrfSerializer)
    def get(self, request):
        return Response(
            {"csrf": get_token(request), "has_refresh": bool(request.COOKIES.get(COOKIE))}
        )


class LoginView(CookieView):
    @extend_schema(request=CredentialsSerializer, responses=AccessSerializer)
    def post(self, request):
        pair = TokenObtainPairSerializer(data=request.data, context={"request": request})
        pair.is_valid(raise_exception=True)
        response = Response({"access": pair.validated_data["access"]})
        response.set_cookie(
            COOKIE,
            pair.validated_data["refresh"],
            max_age=int(api_settings.REFRESH_TOKEN_LIFETIME.total_seconds()),
            httponly=True,
            secure=True,
            samesite="Strict",
            path=PATH,
        )
        return response


class RefreshView(CookieView):
    @extend_schema(request=None, responses=AccessSerializer)
    def post(self, request):
        refresh = request.COOKIES.get(COOKIE)
        if not refresh:
            return Response(status=401)
        token = TokenRefreshSerializer(data={"refresh": refresh})
        try:
            token.is_valid(raise_exception=True)
        except TokenError:
            return Response(status=401)
        return Response({"access": token.validated_data["access"]})


class LogoutView(CookieView):
    @extend_schema(request=None, responses={204: None})
    def post(self, request):
        response = Response(status=204)
        response.set_cookie(
            COOKIE, "", max_age=0, httponly=True, secure=True, samesite="Strict", path=PATH
        )
        return response


urlpatterns = [
    path("csrf/", CsrfView.as_view()),
    path("login/", LoginView.as_view()),
    path("refresh/", RefreshView.as_view()),
    path("logout/", LogoutView.as_view()),
]
