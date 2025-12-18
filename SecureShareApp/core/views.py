from django.shortcuts import get_object_or_404
from django.http import FileResponse, Http404
from django.conf import settings
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.utils import timezone
from pathlib import Path
import mimetypes
import uuid
from django.shortcuts import render, redirect
from core.models import User
from django.contrib import messages
from django.contrib.auth.hashers import check_password, make_password
from django.contrib.auth.models import User as DjangoUser
from django.core.cache import cache
import secrets

from .models import User, Plan, Document, SharedLink, Subscription
from .serializers import (
    UserSerializer,
    PlanSerializer,
    DocumentSerializer,
    DocumentUploadSerializer,
    SharedLinkSerializer,
    SharedLinkCreateSerializer,
    SubscriptionSerializer,
)
from .utils import save_uploaded_file, generate_token


# 0️⃣ --- Admin Login ---
class AdminLogin(APIView):
    def post(self, request):
        email = request.data.get("email")
        password = request.data.get("password")

        if not email or not password:
            return Response(
                {"error": "Email și parolă sunt obligatorii"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            # Verifică în auth_user (Django built-in)
            user = DjangoUser.objects.get(email=email)
            
            # Verifică dacă e superuser
            if not user.is_superuser:
                return Response(
                    {"error": "Accesul admin este disponibil doar pentru superuseri"},
                    status=status.HTTP_403_FORBIDDEN,
                )
            
            if user.check_password(password):
                # Generează token pentru session
                token = secrets.token_urlsafe(32)
                cache.set(f"admin_token:{token}", email, timeout=86400 * 7)  # 7 zile
                
                return Response(
                    {
                        "token": token,
                        "email": email,
                        "username": user.username,
                        "is_superuser": True,
                        "message": "Login reușit",
                    },
                    status=status.HTTP_200_OK,
                )
            else:
                return Response(
                    {"error": "Parolă incorectă"},
                    status=status.HTTP_401_UNAUTHORIZED,
                )
        except DjangoUser.DoesNotExist:
            return Response(
                {"error": "Utilizatorul nu există sau nu este admin"},
                status=status.HTTP_401_UNAUTHORIZED,
            )


# 0️⃣b --- User Login ---
class UserLogin(APIView):
    def post(self, request):
        email = request.data.get("email")
        password = request.data.get("password")

        if not email or not password:
            return Response(
                {"error": "Email și parolă sunt obligatorii"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            # Caută userul după email în User model
            user = User.objects.get(email=email)
            
            # Compară parola plaintext cu hash din bază
            # Prima dată încerc cu check_password (pentru hashed)
            if check_password(password, user.password_hash):
                # Token pentru sesiune user
                token = secrets.token_urlsafe(32)
                cache.set(f"user_token:{token}", str(user.id), timeout=86400 * 7)  # 7 zile
                
                return Response(
                    {
                        "token": token,
                        "user": {
                            "id": str(user.id),
                            "email": user.email,
                            "name": user.name or "User",
                        },
                        "message": "Login reușit",
                    },
                    status=status.HTTP_200_OK,
                )
            else:
                # Dacă check_password nu merge, încerc direct comparison (plaintext)
                if user.password_hash == password:
                    token = secrets.token_urlsafe(32)
                    cache.set(f"user_token:{token}", str(user.id), timeout=86400 * 7)
                    
                    return Response(
                        {
                            "token": token,
                            "user": {
                                "id": str(user.id),
                                "email": user.email,
                                "name": user.name or "User",
                            },
                            "message": "Login reușit",
                        },
                        status=status.HTTP_200_OK,
                    )
                else:
                    return Response(
                        {"error": "Email sau parolă incorectă"},
                        status=status.HTTP_401_UNAUTHORIZED,
                    )
        except User.DoesNotExist:
            return Response(
                {"error": "Email sau parolă incorectă"},
                status=status.HTTP_401_UNAUTHORIZED,
            )


# 1️⃣ --- Creare utilizator simplu ---
class UserCreate(APIView):
    def post(self, request):
        email = request.data.get("email")
        password_hash = request.data.get("password_hash")
        name = request.data.get("name")
        plan_id = request.data.get("plan_id")

        # Hash parola
        hashed_password = make_password(password_hash)
        
        plan = Plan.objects.filter(id=plan_id).first() if plan_id else None
        user = User.objects.create(email=email, password_hash=hashed_password, name=name, plan=plan)
        return Response(UserSerializer(user).data, status=status.HTTP_201_CREATED)


# 2️⃣ --- Listare planuri ---
class PlanList(APIView):
    def get(self, request):
        plans = Plan.objects.all()
        serializer = PlanSerializer(plans, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = PlanSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        plan = serializer.save()
        return Response(PlanSerializer(plan).data, status=status.HTTP_201_CREATED)


# 2️⃣b --- Ștergere plan ---
class PlanDetail(APIView):
    def delete(self, request, id):
        plan = get_object_or_404(Plan, id=id)
        plan.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


# 3️⃣ --- Upload document ---
class DocumentUpload(APIView):
    def post(self, request):
        serializer = DocumentUploadSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = get_object_or_404(User, pk=serializer.validated_data["user_id"])
        django_file = serializer.validated_data["file"]
        
        # Verifică dacă utilizatorul are abonament activ
        active_sub = user.get_active_subscription()
        if not active_sub:
            return Response(
                {"error": "Nu ai abonament activ"},
                status=status.HTTP_403_FORBIDDEN
            )
        
        # Calculează spațiul de stocare folosit în MB
        used_storage_mb = sum(doc.size or 0 for doc in user.documents.all()) / (1024 * 1024)
        file_size_mb = django_file.size / (1024 * 1024)
        max_storage_mb = active_sub.plan.max_storage_mb
        
        # Verifică dacă spațiul disponibil este suficient
        if used_storage_mb + file_size_mb > max_storage_mb:
            available_mb = max_storage_mb - used_storage_mb
            return Response(
                {
                    "error": f"Spațiu insuficient. Ai {available_mb:.2f}MB disponibili, dar fișierul are {file_size_mb:.2f}MB",
                    "used_storage_mb": used_storage_mb,
                    "max_storage_mb": max_storage_mb,
                    "file_size_mb": file_size_mb,
                },
                status=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE
            )
        
        rel_path, size = save_uploaded_file(django_file, subdir=f"user_{user.id}")

        doc = Document.objects.create(
            user=user,
            file_name=django_file.name,
            file_path=rel_path,
            mime_type=django_file.content_type or mimetypes.guess_type(django_file.name)[0],
            size=size,
        )

        return Response(DocumentSerializer(doc).data, status=status.HTTP_201_CREATED)


# 3️⃣b --- Listare documente ---
class DocumentList(APIView):
    def get(self, request):
        documents = Document.objects.all()
        serializer = DocumentSerializer(documents, many=True)
        return Response(serializer.data)


# 4️⃣ --- Creare link de partajare ---
class SharedLinkCreate(APIView):
    def post(self, request):
        serializer = SharedLinkCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        doc = get_object_or_404(Document, pk=serializer.validated_data["document_id"])
        user = get_object_or_404(User, pk=serializer.validated_data["user_id"])
        
        # Verifică dacă utilizatorul are abonament activ
        active_sub = user.get_active_subscription()
        if not active_sub:
            return Response(
                {"error": "Nu ai abonament activ"},
                status=status.HTTP_403_FORBIDDEN
            )
        
        # Numără link-urile existente ale utilizatorului
        existing_links = SharedLink.objects.filter(user=user, is_active=True).count()
        max_links = active_sub.plan.max_links
        
        if existing_links >= max_links:
            return Response(
                {
                    "error": f"Ai atins limita de {max_links} linkuri de partajare. Dezactiveaza unul pentru a crea altul.",
                    "current_links": existing_links,
                    "max_links": max_links,
                },
                status=status.HTTP_403_FORBIDDEN
            )
        
        token = generate_token(32)

        link = SharedLink.objects.create(
            document=doc,
            user=user,
            token=token,
            expires_at=serializer.validated_data.get("expires_at"),
            max_downloads=serializer.validated_data.get("max_downloads"),
        )

        return Response(SharedLinkSerializer(link).data, status=status.HTTP_201_CREATED)


# 4️⃣b --- Listare link-uri de partajare ---
class SharedLinkList(APIView):
    def get(self, request):
        links = SharedLink.objects.all()
        serializer = SharedLinkSerializer(links, many=True)
        return Response(serializer.data)


# 5️⃣ --- Descărcare fișier prin link ---
class SharedLinkResolveDownload(APIView):
    def get(self, request, token: str):
        try:
            link = SharedLink.objects.get(token=token, is_active=True)
        except SharedLink.DoesNotExist:
            return Response({"detail": "Link nu există"}, status=status.HTTP_404_NOT_FOUND)

        if link.is_expired():
            return Response({"detail": "Token expirat"}, status=status.HTTP_404_NOT_FOUND)
        if link.max_downloads is not None and link.downloads_count >= link.max_downloads:
            return Response({"detail": "Limita de descărcări atinsă"}, status=status.HTTP_404_NOT_FOUND)

        file_path = Path(settings.MEDIA_ROOT) / link.document.file_path
        if not file_path.exists():
            return Response({"detail": "Fișier lipsă"}, status=status.HTTP_404_NOT_FOUND)

        link.downloads_count += 1
        link.save(update_fields=["downloads_count"])

        mime, _ = mimetypes.guess_type(file_path.name)
        response = FileResponse(open(file_path, "rb"), content_type=mime or link.document.mime_type)
        response["Content-Disposition"] = f'attachment; filename="{link.document.file_name}"'
        return response


# 6️⃣ --- Listare / criere abonamente ---
class SubscriptionListCreate(APIView):
    def get(self, request):
        subscriptions = Subscription.objects.all()
        return Response(SubscriptionSerializer(subscriptions, many=True).data)

    def post(self, request):
        from datetime import timedelta, datetime
        
        user_id = request.data.get("user")
        plan_id = request.data.get("plan")
        start_date = request.data.get("start_date")
        
        if not all([user_id, plan_id, start_date]):
            return Response(
                {"error": "user, plan, and start_date are required"},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        try:
            user = User.objects.get(id=user_id)
            plan = Plan.objects.get(id=plan_id)
        except (User.DoesNotExist, Plan.DoesNotExist):
            return Response(
                {"error": "User or Plan not found"},
                status=status.HTTP_404_NOT_FOUND
            )
        
        # Calculează end_date din start_date + plan.duration_days
        start = datetime.strptime(start_date, "%Y-%m-%d").date() if isinstance(start_date, str) else start_date
        end = start + timedelta(days=plan.duration_days)
        
        sub = Subscription.objects.create(
            user=user,
            plan=plan,
            start_date=start,
            end_date=end,
            status="active"
        )
        
        return Response(SubscriptionSerializer(sub).data, status=status.HTTP_201_CREATED)


class UserListCreate(APIView):
    """
    GET -> lista utilizatori
    POST -> creare utilizator nou
    """
    def get(self, request):
        users = User.objects.all()
        serializer = UserSerializer(users, many=True)
        return Response(serializer.data)

    def post(self, request):
        email = request.data.get("email")
        password_hash = request.data.get("password_hash")
        name = request.data.get("name")
        plan_id = request.data.get("plan_id")

        # Hash parola cu Django's make_password
        hashed_password = make_password(password_hash)
        
        plan = Plan.objects.filter(id=plan_id).first() if plan_id else None
        user = User.objects.create(email=email, password_hash=hashed_password, name=name, plan=plan)
        return Response(UserSerializer(user).data, status=status.HTTP_201_CREATED)


class UserDetail(APIView):
    """
    DELETE -> șterge utilizator după ID
    """
    def delete(self, request, id):
        user = get_object_or_404(User, id=id)
        user.delete()
        return Response({"message": "User deleted successfully"}, status=status.HTTP_204_NO_CONTENT)

def admin_add_user(request):
    if request.method == "POST":
        name = request.POST.get("name")
        email = request.POST.get("email")
        password = request.POST.get("password")

        # Salvează în baza de date
        new_user = User(name=name, email=email, password_hash=password)
        new_user.save()

        messages.success(request, f"User {name} has been created successfully ✅")
        return redirect("/admin/users/")

    return render(request, "admin_add_user.html")

def admin_users(request):
    users = User.objects.all()
    return render(request, "admin_users.html", {"users": users})

def add_plan(request):
    if request.method == "POST":
        name = request.POST.get("name")
        price_monthly = request.POST.get("price_monthly")
        price_yearly = request.POST.get("price_yearly")
        max_links = request.POST.get("max_links")
        max_storage_mb = request.POST.get("max_storage_mb")

        Plan.objects.create(
            name=name,
            price_monthly=price_monthly,
            price_yearly=price_yearly,
            max_links=max_links,
            max_storage_mb=max_storage_mb
        )
        return redirect("admin_plans")

    return render(request, "admin/add_plan.html")


# 7️⃣ --- Statistici utilizator (stocare și linkuri) ---
class UserStatsView(APIView):
    def get(self, request, user_id):
        """Returnează statistici despre utilizarea resurselor utilizatorului"""
        user = get_object_or_404(User, pk=user_id)
        
        storage_stats = user.get_storage_stats()
        links_stats = user.get_shared_links_stats()
        
        if not storage_stats or not links_stats:
            return Response(
                {"error": "Utilizatorul nu are abonament activ"},
                status=status.HTTP_403_FORBIDDEN
            )
        
        return Response({
            "user_id": str(user.id),
            "storage": storage_stats,
            "shared_links": links_stats,
        }, status=status.HTTP_200_OK)
