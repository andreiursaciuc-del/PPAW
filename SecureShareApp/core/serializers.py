from rest_framework import serializers
from .models import User, Plan, Document, SharedLink, Subscription


class PlanSerializer(serializers.ModelSerializer):
    class Meta:
        model = Plan
        fields = "__all__"


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id","email","name","plan","created_at","updated_at"]


class DocumentUploadSerializer(serializers.Serializer):
    file = serializers.FileField()
    user_id = serializers.UUIDField()


class DocumentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Document
        fields = "__all__"


class SharedLinkCreateSerializer(serializers.Serializer):
    document_id = serializers.UUIDField()
    user_id = serializers.UUIDField()
    expires_at = serializers.DateTimeField(required=True)  # OBLIGATORIU
    max_downloads = serializers.IntegerField(required=True, min_value=1)  # OBLIGATORIU


class SharedLinkSerializer(serializers.ModelSerializer):
    share_url = serializers.SerializerMethodField()
    
    class Meta:
        model = SharedLink
        fields = "__all__"
    
    def get_share_url(self, obj):
        """Generează URL-ul de partajare complet"""
        return f"http://localhost:8000/api/links/{obj.token}/download/"


class SubscriptionSerializer(serializers.ModelSerializer):
    plan = PlanSerializer(read_only=True)  # Nested plan details
    
    class Meta:
        model = Subscription
        fields = "__all__"