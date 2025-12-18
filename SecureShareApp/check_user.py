#!/usr/bin/env python
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'secureshareapp.settings')
django.setup()

from core.models import User, Subscription
from django.utils import timezone

user = User.objects.get(email="andrei@student.ro")
print(f"User: {user.email} - {user.name}")
print(f"\nAbonamente:")

subs = Subscription.objects.filter(user=user)
for sub in subs:
    print(f"  - Plan: {sub.plan.name}")
    print(f"    Status: {sub.status}")
    print(f"    Start: {sub.start_date}")
    print(f"    End: {sub.end_date}")
    print(f"    Is active: {sub.is_active()}")
    print()
