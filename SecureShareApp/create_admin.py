import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'secureshareapp.settings')
django.setup()

from core.models import User

email = 'admin@secureshare.com'
password = 'password123'

# Verifică dacă admin există deja
if not User.objects.filter(email=email).exists():
    user = User.objects.create(
        email=email,
        name='Administrator',
        password_hash=password
    )
    print(f'✅ Admin creat: {email}')
else:
    user = User.objects.get(email=email)
    user.password_hash = password
    user.save()
    print(f'✅ Admin actualizat: {email}')
