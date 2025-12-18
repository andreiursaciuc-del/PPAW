#!/usr/bin/env python
import os
import django
from datetime import date

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'secureshareapp.settings')
django.setup()

from core.models import Subscription, User
from django.utils import timezone

print("=" * 60)
print("VERIFICARE ABONAMENTE")
print("=" * 60)

today = timezone.now().date()
print(f"Data de astazi: {today}\n")

subscriptions = Subscription.objects.all()

for sub in subscriptions:
    user = sub.user
    status_ok = "✅" if sub.status == "active" else "❌"
    date_ok = "✅" if sub.start_date <= today <= sub.end_date else "❌"
    is_active = sub.is_active()
    
    print(f"{status_ok} User: {user.email}")
    print(f"   Plan: {sub.plan.name}")
    print(f"   Status DB: {sub.status}")
    print(f"   {date_ok} Date range: {sub.start_date} to {sub.end_date}")
    print(f"   Is active: {is_active}")
    
    # Dacă data e valida dar status nu e active, fixa-l
    if sub.start_date <= today <= sub.end_date and sub.status != "active":
        print(f"   🔧 FIXING: Set status to 'active'")
        sub.status = "active"
        sub.save()
    
    print()
