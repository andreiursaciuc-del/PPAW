import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'secureshareapp.settings')
django.setup()

from core.models import User, Plan

try:
    print("✅ Database connected successfully!")
    print(f"Total Users: {User.objects.count()}")
    print(f"Total Plans: {Plan.objects.count()}")
    
    if User.objects.exists():
        user = User.objects.first()
        print(f"First user: {user.email} (Name: {user.name})")
    else:
        print("⚠️ No users in database")
    
    if Plan.objects.exists():
        plan = Plan.objects.first()
        print(f"First plan: {plan.name} (Max links: {plan.max_links})")
    else:
        print("⚠️ No plans in database")
        
except Exception as e:
    print(f"❌ Database connection error: {e}")
