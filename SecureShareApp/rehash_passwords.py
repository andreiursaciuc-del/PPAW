#!/usr/bin/env python
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'secureshareapp.settings')
django.setup()

from django.contrib.auth.hashers import make_password
from core.models import User

# Rehashează parolele existente
users = User.objects.all()
count = 0

for user in users:
    # Dacă nu e deja hashată (lungime < 70 chars, plaintext are ~6-20 chars)
    if len(user.password_hash) < 70:
        old_pass = user.password_hash
        user.password_hash = make_password(old_pass)
        user.save()
        count += 1
        print(f"✅ Rehashed: {user.email}")
    else:
        print(f"⏭️  Skip (already hashed): {user.email}")

print(f"\n✅ Total rehashed: {count}")
