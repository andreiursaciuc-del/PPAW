#!/usr/bin/env python
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'secureshareapp.settings')
django.setup()

from django.contrib.auth.hashers import make_password
from core.models import User

# Creează un test user
test_email = "testuser@example.com"
test_password = "password123"

# Șterge dacă există deja
User.objects.filter(email=test_email).delete()

# Crează nou cu parolă hashată
hashed = make_password(test_password)
user = User.objects.create(
    email=test_email,
    password_hash=hashed,
    name="Test User"
)

print(f"✅ Created test user:")
print(f"   Email: {test_email}")
print(f"   Password: {test_password}")
print(f"   Hash: {user.password_hash}")
