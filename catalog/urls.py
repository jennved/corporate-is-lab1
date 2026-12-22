from django.urls import path

from . import views

app_name = "catalog"

urlpatterns = [
    path("product/<slug:slug>/subscribe/", views.SubscribeView.as_view(), name="subscribe"),
    path("", views.ProductListView.as_view(), name="product_list"),
    path("product/<slug:slug>/", views.ProductDetailView.as_view(), name="product_detail"),
    path("product/<slug:slug>/review/", views.ReviewCreateView.as_view(), name="review_create"),
]
