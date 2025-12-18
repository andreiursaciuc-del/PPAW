from django.urls import path
from .views import (
    PlanList, PlanDetail, UserListCreate, UserDetail, DocumentUpload, DocumentList, SharedLinkCreate, SharedLinkList,
    SharedLinkResolveDownload, SubscriptionListCreate, AdminLogin, UserLogin, UserStatsView,
)


urlpatterns = [
    path("admin/login/", AdminLogin.as_view()),
    path("users/login/", UserLogin.as_view()),
    path("plans/", PlanList.as_view()),
    path("plans/<str:id>/", PlanDetail.as_view()),
    path("users/", UserListCreate.as_view()),
    path("users/<str:id>/", UserDetail.as_view()),
    path("users/<str:user_id>/stats/", UserStatsView.as_view()),
    path("documents/", DocumentList.as_view()),
    path("documents/upload/", DocumentUpload.as_view()),
    path("links/", SharedLinkList.as_view()),
    path("shared-links/", SharedLinkList.as_view()),  # Alias for frontend
    path("links/create/", SharedLinkCreate.as_view()),
    path("links/<str:token>/download/", SharedLinkResolveDownload.as_view()),
    path("subscriptions/", SubscriptionListCreate.as_view()),
]