import uuid
from django.db import models
from django.utils import timezone


# === 1️⃣ PLAN ===
class Plan(models.Model):
    name = models.CharField(max_length=50)
    price_monthly = models.DecimalField(max_digits=8, decimal_places=2)
    max_links = models.IntegerField()
    max_storage_mb = models.IntegerField()
    duration_days = models.IntegerField(default=30, help_text="Durata planului în zile (30 = 1 lună, 365 = 1 an)")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} (Monthly: ${self.price_monthly})"

    class Meta:
        db_table = 'plans'

# === 2️⃣ USER ===
class User(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    email = models.EmailField(unique=True)
    password_hash = models.CharField(max_length=255)
    name = models.CharField(max_length=255, null=True, blank=True)
    plan = models.ForeignKey(Plan, null=True, blank=True, on_delete=models.SET_NULL)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "users"

    def __str__(self):
        return self.email
    
    def get_active_subscription(self):
        """Returnează abonamentul activ al utilizatorului (dacă există)"""
        from django.utils import timezone
        today = timezone.now().date()
        return self.subscriptions.filter(
            start_date__lte=today,
            end_date__gte=today,
            status="active"
        ).first()
    
    def get_storage_stats(self):
        """Returnează statistici despre utilizarea spațiului de stocare"""
        active_sub = self.get_active_subscription()
        if not active_sub:
            return None
        
        used_mb = sum(doc.size or 0 for doc in self.documents.all()) / (1024 * 1024)
        max_mb = active_sub.plan.max_storage_mb
        
        return {
            "used_mb": round(used_mb, 2),
            "max_mb": max_mb,
            "available_mb": round(max_mb - used_mb, 2),
            "percentage": round((used_mb / max_mb * 100) if max_mb > 0 else 0, 2),
        }
    
    def get_shared_links_stats(self):
        """Returnează statistici despre utilizarea linkurilor de partajare"""
        active_sub = self.get_active_subscription()
        if not active_sub:
            return None
        
        active_links = self.shared_links.filter(is_active=True).count()
        max_links = active_sub.plan.max_links
        
        return {
            "active_links": active_links,
            "max_links": max_links,
            "available_links": max_links - active_links,
            "percentage": round((active_links / max_links * 100) if max_links > 0 else 0, 2),
        }


# === 3️⃣ DOCUMENT ===
class Document(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey("User", on_delete=models.CASCADE, related_name="documents")
    file_name = models.CharField(max_length=255)
    file_path = models.CharField(max_length=512)
    mime_type = models.CharField(max_length=100, null=True, blank=True)
    size = models.BigIntegerField(null=True, blank=True)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "documents"
        indexes = [
            models.Index(fields=["user"], name="IX_documents_user_id"),
        ]

    def __str__(self):
        return self.file_name


# === 4️⃣ SHARED LINK ===
class SharedLink(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    document = models.ForeignKey("Document", on_delete=models.CASCADE, related_name="shared_links")
    user = models.ForeignKey("User", on_delete=models.CASCADE, related_name="shared_links")
    token = models.CharField(max_length=64, unique=True)
    expires_at = models.DateTimeField(null=True, blank=True)
    max_downloads = models.IntegerField(null=True, blank=True)
    downloads_count = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    is_active = models.BooleanField(default=True)

    class Meta:
        db_table = "shared_links"
        indexes = [
            models.Index(fields=["user"], name="IX_shared_links_user_id"),
            models.Index(fields=["document"], name="IX_shared_links_document_id"),
        ]

    def is_expired(self):
        if not self.expires_at:
            return False
        return timezone.now() > self.expires_at


# === 5️⃣ SUBSCRIPTION ===
class Subscription(models.Model):
    STATUS_CHOICES = (
        ("active", "active"),
        ("expired", "expired"),
        ("canceled", "canceled"),
    )

    id = models.AutoField(primary_key=True)
    user = models.ForeignKey("User", on_delete=models.CASCADE, related_name="subscriptions")
    plan = models.ForeignKey("Plan", on_delete=models.PROTECT, related_name="subscriptions")
    start_date = models.DateField()
    end_date = models.DateField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="active")
    payment_provider = models.CharField(max_length=50, null=True, blank=True)
    payment_ref = models.CharField(max_length=255, null=True, blank=True)

    class Meta:
        db_table = "subscriptions"
        indexes = [
            models.Index(fields=["user"], name="IX_subscriptions_user_id"),
            models.Index(fields=["status"], name="IX_subscriptions_status"),
        ]

    def is_active(self):
        """Verifică dacă abonamentul este activ astazi"""
        today = timezone.now().date()
        return self.start_date <= today <= self.end_date and self.status == "active"
