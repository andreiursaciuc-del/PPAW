from django.db import migrations
from django.utils import timezone
from datetime import timedelta


def set_default_expiration(apps, schema_editor):
    """Set default expiration for old links (7 days from now)"""
    SharedLink = apps.get_model('core', 'SharedLink')
    default_expiration = timezone.now() + timedelta(days=7)
    
    # Actualizează linkurile cu expires_at = NULL
    SharedLink.objects.filter(expires_at__isnull=True).update(expires_at=default_expiration)


class Migration(migrations.Migration):

    dependencies = [
        ('core', '0003_alter_subscription_status'),
    ]

    operations = [
        migrations.RunPython(set_default_expiration),
    ]
