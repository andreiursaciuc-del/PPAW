#!/usr/bin/env python
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'secureshareapp.settings')
django.setup()

from django.contrib.auth.models import User as DjangoUser
from core.models import User, Plan

# Check existing users
print("=" * 60)
print("DJANGO ADMIN USERS (auth_user)")
print("=" * 60)
admin_users = DjangoUser.objects.all()
if admin_users.exists():
    for u in admin_users:
        print(f"✅ {u.email} - {u.username}")
else:
    print("❌ No admin users found!")
    print("\nCreating admin user...")
    admin = DjangoUser.objects.create_user(
        username="admin",
        email="admin@secureshare.com",
        password="admin123",
        is_staff=True,
        is_superuser=True
    )
    print(f"✅ Created admin: {admin.email}")

print("\n" + "=" * 60)
print("REGULAR USERS (core.User)")
print("=" * 60)
regular_users = User.objects.all()
if regular_users.exists():
    for u in regular_users:
        print(f"✅ {u.email} - {u.name}")
else:
    print("❌ No regular users found!")

print("\n" + "=" * 60)
print("PLANS")
print("=" * 60)
plans = Plan.objects.all()
if plans.exists():
    for p in plans:
        print(f"✅ {p.name} - ${p.price_monthly}")
else:
    print("❌ No plans found!")
    print("\nCreating sample plans...")
    Plan.objects.create(
        name="Free",
        price_monthly=0,
        max_links=5,
        max_storage_mb=100,
        duration_days=30
    )
    Plan.objects.create(
        name="Pro",
        price_monthly=9.99,
        max_links=50,
        max_storage_mb=1024,
        duration_days=30
    )
    print("✅ Plans created!")
