from django.contrib import admin
from django.utils.html import format_html

# Register your models here.

from .models import User, Plan, Document, SharedLink, Subscription


@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = ("email", "name", "plan", "created_at")
    search_fields = ("email", "name")


@admin.register(Plan)
class PlanAdmin(admin.ModelAdmin):
    list_display = ("name", "price_monthly", "max_links", "max_storage_mb")


@admin.register(Document)
class DocumentAdmin(admin.ModelAdmin):
    list_display = ("file_name", "get_user_email", "get_size_display", "mime_type", "uploaded_at", "get_shared_links_count")
    search_fields = ("file_name", "user__email")
    list_filter = ("mime_type", "uploaded_at")
    readonly_fields = ("id", "uploaded_at")
    
    def get_user_email(self, obj):
        """Afișează emailul utilizatorului"""
        return obj.user.email if obj.user else "-"
    get_user_email.short_description = "User"
    
    def get_size_display(self, obj):
        """Afișează dimensiunea în format uman"""
        if not obj.size:
            return "-"
        size = obj.size
        for unit in ['B', 'KB', 'MB', 'GB']:
            if size < 1024:
                return f"{size:.2f} {unit}"
            size /= 1024
        return f"{size:.2f} TB"
    get_size_display.short_description = "Dimensiune"
    
    def get_shared_links_count(self, obj):
        """Numără link-urile de partajare active"""
        count = obj.shared_links.filter(is_active=True).count()
        color = "green" if count > 0 else "gray"
        return format_html(
            '<span style="color: {}; font-weight: bold;">{} link-uri</span>',
            color, count
        )
    get_shared_links_count.short_description = "Link-uri Active"


@admin.register(SharedLink)
class SharedLinkAdmin(admin.ModelAdmin):
    list_display = ("token_short", "document", "user", "get_status_badge", "expires_at", "downloads_count", "max_downloads", "get_days_until_expire")
    search_fields = ("token", "user__email", "document__file_name")
    list_filter = ("is_active", "created_at")
    readonly_fields = ("token", "created_at", "downloads_count", "get_share_url")
    
    def token_short(self, obj):
        """Afișează primele 20 caractere din token"""
        return f"{obj.token[:20]}..."
    token_short.short_description = "Token"
    
    def get_status_badge(self, obj):
        """Afișează status-ul cu culoare"""
        is_expired = obj.is_expired()
        status_text = "Expirat" if is_expired else "Activ"
        color = "red" if is_expired else "green"
        return format_html(
            '<span style="color: {}; font-weight: bold;">🔴 {}</span>' if is_expired 
            else '<span style="color: {}; font-weight: bold;">🟢 {}</span>',
            color, status_text
        )
    get_status_badge.short_description = "Status"
    
    def get_days_until_expire(self, obj):
        """Calculează zilele până la expirare"""
        if not obj.expires_at:
            return "∞ Niciodată"
        from django.utils import timezone
        from datetime import timedelta
        diff = obj.expires_at - timezone.now()
        if diff.total_seconds() < 0:
            return "❌ Expirat"
        days = diff.days
        return f"{days} zile"
    get_days_until_expire.short_description = "Zile până Expirare"
    
    def get_share_url(self, obj):
        """Afișează URL-ul de partajare complet"""
        url = f"http://localhost:5173/download/{obj.token}"
        return format_html('<a href="{}" target="_blank">{}</a>', url, url)
    get_share_url.short_description = "URL de Partajare"



@admin.register(Subscription)
class SubscriptionAdmin(admin.ModelAdmin):
    list_display = ("user", "plan", "status", "start_date", "end_date")
    list_filter = ("status",)