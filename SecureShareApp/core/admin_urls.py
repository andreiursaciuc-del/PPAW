from django.urls import path
from . import admin_views

urlpatterns = [
    # Dashboard
    path("", admin_views.dashboard_view, name="admin_dashboard"),

    # Documents
    path("documents/", admin_views.document_list, name="admin_documents"),
    path("documents/add/", admin_views.add_document, name="admin_add_document"),
    path("documents/edit/<int:pk>/", admin_views.edit_document, name="admin_edit_document"),
    path("documents/delete/<int:pk>/", admin_views.delete_document, name="admin_delete_document"),

    # Plans
    path("plans/", admin_views.plan_list, name="admin_plans"),
    path("plans/add/", admin_views.add_plan, name="admin_add_plan"),
    path("plans/edit/<int:pk>/", admin_views.edit_plan, name="admin_edit_plan"),
    path("plans/delete/<int:pk>/", admin_views.delete_plan, name="admin_delete_plan"),

    # Users
    path("users/", admin_views.user_list, name="admin_users"),
    path("users/add/", admin_views.add_user, name="admin_add_user"),
    path("users/edit/<int:pk>/", admin_views.edit_user, name="admin_edit_user"),
    path("users/delete/<int:pk>/", admin_views.delete_user, name="admin_delete_user"),

    # Subscriptions
    path("subscriptions/", admin_views.subscription_list, name="admin_subscriptions"),
    path("subscriptions/add/", admin_views.add_subscription, name="admin_add_subscription"),
    path("subscriptions/edit/<int:pk>/", admin_views.edit_subscription, name="admin_edit_subscription"),
    path("subscriptions/delete/<int:pk>/", admin_views.delete_subscription, name="admin_delete_subscription"),

    # Shared Links
    path("shared-links/", admin_views.shared_links, name="admin_shared_links"),
    path("shared-links/add/", admin_views.add_shared_link, name="admin_add_shared_link"),
    path("shared-links/edit/<int:pk>/", admin_views.edit_shared_link, name="admin_edit_shared_link"),
    path("shared-links/delete/<int:pk>/", admin_views.delete_shared_link, name="admin_delete_shared_link"),
]
