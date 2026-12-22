from django.contrib.auth import get_user_model
from rest_framework.test import APIClient, APITestCase


class CookieTests(APITestCase):
    def test_cookie_lifecycle_and_csrf(self):
        client = APIClient(enforce_csrf_checks=True)
        get_user_model().objects.create_user("testbuyer", password="test-pass")
        self.assertFalse(client.get("/api/auth/csrf/").data["has_refresh"])
        header = {"HTTP_X_CSRFTOKEN": client.get("/api/auth/csrf/").data["csrf"]}
        login = client.post(
            "/api/auth/login/", {"username": "testbuyer", "password": "test-pass"}, **header
        )
        self.assertEqual(list(login.data), ["access"])
        cookie = login.cookies["shop-refresh"]
        self.assertTrue(client.get("/api/auth/csrf/").data["has_refresh"])
        self.assertTrue(cookie["secure"] and cookie["httponly"])
        self.assertEqual(cookie["samesite"], "Strict")
        self.assertEqual(cookie["path"], "/api/auth/")
        self.assertEqual(client.post("/api/auth/refresh/").status_code, 403)
        self.assertIn("access", client.post("/api/auth/refresh/", **header).data)
        self.assertEqual(client.post("/api/auth/logout/", **header).status_code, 204)
        self.assertEqual(client.post("/api/auth/refresh/", **header).status_code, 401)
