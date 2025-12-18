from django.shortcuts import render, redirect, get_object_or_404
from .models import Document, Plan, User, Subscription, SharedLink
from django.http import HttpResponse
from django.utils import timezone
from datetime import timedelta, datetime
from django.contrib import messages
from django.contrib.auth import get_user_model
import uuid

def dashboard_view(request):
    """Pagina principală"""
    return render(request, "admin/dashboard.html")


# 🧾 LISTARE DOCUMENTE
def document_list(request):
    docs = Document.objects.select_related("user").all().order_by("-id")
    return render(request, "admin/document_list.html", {"documents": docs})


# ➕ ADAUGARE DOCUMENT
def add_document(request):
    users = User.objects.all()
    if request.method == "POST":
        user_id = request.POST.get("user")
        file_name = request.POST.get("file_name")
        file_path = request.POST.get("file_path")
        mime_type = request.POST.get("mime_type")
        size = request.POST.get("size")

        Document.objects.create(
            user_id=user_id,
            file_name=file_name,
            file_path=file_path,
            mime_type=mime_type,
            size=size,
        )
        messages.success(request, "Document added successfully ✅")
        return redirect("/admin/documents/")

    return render(request, "admin/add_document.html", {"users": users})


# ✏️ EDITARE DOCUMENT
def edit_document(request, pk):
    doc = get_object_or_404(Document, pk=pk)
    users = User.objects.all()

    if request.method == "POST":
        doc.user_id = request.POST.get("user")
        doc.file_name = request.POST.get("file_name")
        doc.file_path = request.POST.get("file_path")
        doc.mime_type = request.POST.get("mime_type")
        doc.size = request.POST.get("size")
        doc.save()
        messages.success(request, "Document updated successfully ✏️")
        return redirect("/admin/documents/")

    return render(request, "admin/edit_document.html", {"doc": doc, "users": users})


# ❌ ȘTERGERE DOCUMENT
def delete_document(request, pk):
    doc = get_object_or_404(Document, pk=pk)
    if request.method == "POST":
        doc.delete()
        messages.warning(request, "Document deleted 🗑️")
        return redirect("/admin/documents/")

    return render(request, "admin/delete_confirm.html", {"doc": doc})




# -------------------- PLANS --------------------
def plan_list(request):
    plans = Plan.objects.all()
    return render(request, "admin/plan_list.html", {"plans": plans})

def add_plan(request):
    if request.method == "POST":
        name = request.POST.get("name")
        price_monthly = request.POST.get("price_monthly")
        price_yearly = request.POST.get("price_yearly")
        max_links = request.POST.get("max_links")
        max_storage_mb = request.POST.get("max_storage_mb")
        duration_days = request.POST.get("duration_days", 30)

        Plan.objects.create(
            name=name,
            price_monthly=price_monthly,
            price_yearly=price_yearly,
            max_links=max_links,
            max_storage_mb=max_storage_mb,
            duration_days=int(duration_days)
        )

        return redirect("admin_plans")

    return render(request, "admin/add_plan.html")

def edit_plan(request, pk):
    plan = get_object_or_404(Plan, pk=pk)

    if request.method == "POST":
        plan.name = request.POST.get("name")
        plan.price_monthly = request.POST.get("price_monthly")
        plan.price_yearly = request.POST.get("price_yearly")
        plan.max_links = request.POST.get("max_links")
        plan.max_storage_mb = request.POST.get("max_storage_mb")
        plan.duration_days = int(request.POST.get("duration_days", 30))
        plan.save()
        return redirect("admin_plans")

    return render(request, "admin/edit_plan.html", {"plan": plan})

def delete_plan(request, pk):
    plan = get_object_or_404(Plan, pk=pk)

    if request.method == "POST":
        plan.delete()
        return redirect("admin_plans")

    return render(request, "admin/delete_plan.html", {"plan": plan})


# -------------------- USERS --------------------
def user_list(request):
    users = User.objects.all()
    return render(request, "admin/user_list.html", {"users": users})

def add_user(request):
    if request.method == "POST":
        name = request.POST.get("name")
        email = request.POST.get("email")
        password_hash = request.POST.get("password_hash")
        plan_id = request.POST.get("plan")
        plan = Plan.objects.filter(id=plan_id).first() if plan_id else None

        User.objects.create(name=name, email=email, password_hash=password_hash, plan=plan)
        return redirect("users_list")

    plans = Plan.objects.all()
    return render(request, "admin/add_user.html", {"plans": plans})

def edit_user(request, user_id):
    user = get_object_or_404(User, id=user_id)
    plans = Plan.objects.all()

    if request.method == "POST":
        user.name = request.POST.get("name")
        user.email = request.POST.get("email")
        user.password = request.POST.get("password")
        plan_id = request.POST.get("plan")
        if plan_id:
            user.plan_id = plan_id
        user.save()
        return redirect("admin_users")

    return render(request, "admin/edit_user.html", {"user": user, "plans": plans})

def delete_user(request, pk):
    user = get_object_or_404(User, pk=pk)

    if request.method == "POST":
        user.delete()
        messages.success(request, "User deleted successfully ✅")
        return redirect("users_list")

    return render(request, "admin/delete_user.html", {"user": user})

# -------------------- SUBSCRIPTIONS --------------------
def subscription_list(request):
    subs = Subscription.objects.all()
    return render(request, "admin/subscription_list.html", {"subs": subs})

def add_subscription(request):
    users = User.objects.all()
    plans = Plan.objects.all()

    if request.method == "POST":
        user_id = request.POST.get("user")
        plan_id = request.POST.get("plan")
        start_date = request.POST.get("start_date")

        if user_id and plan_id and start_date:
            user = User.objects.get(id=user_id)
            plan = Plan.objects.get(id=plan_id)

            # Convertim start_date string la date object
            start = datetime.strptime(start_date, "%Y-%m-%d").date()
            # Calculăm end_date folosind duration_days din plan
            end = start + timedelta(days=plan.duration_days)

            Subscription.objects.create(
                user=user,
                plan=plan,
                start_date=start,
                end_date=end,
                status="active"
            )
            messages.success(request, "Subscription added successfully ✅")
            return redirect("admin_subscriptions")

    return render(request, "admin/add_subscription.html", {"users": users, "plans": plans})

def edit_subscription(request, pk):
    subscription = get_object_or_404(Subscription, pk=pk)
    users = User.objects.all()
    plans = Plan.objects.all()

    if request.method == "POST":
        user_id = request.POST.get("user")
        plan_id = request.POST.get("plan")
        start_date = request.POST.get("start_date")
        status = request.POST.get("status", "active")

        # Convertim start_date string la date object
        start = datetime.strptime(start_date, "%Y-%m-%d").date()
        # Calculăm end_date folosind duration_days din plan
        plan = Plan.objects.get(id=plan_id)
        end = start + timedelta(days=plan.duration_days)

        subscription.user_id = user_id
        subscription.plan_id = plan_id
        subscription.start_date = start
        subscription.end_date = end
        subscription.status = status
        subscription.save()
        messages.success(request, "Subscription updated successfully ✏️")

        return redirect("admin_subscriptions")

    return render(request, "admin/edit_subscription.html", {
        "subscription": subscription,
        "users": users,
        "plans": plans,
    })

def delete_subscription(request, pk):
    subscription = get_object_or_404(Subscription, pk=pk)
    
    if request.method == "POST":
        subscription.delete()
        return redirect("admin_subscriptions")
    
    return render(request, "admin/delete_subscription.html", {"subscription": subscription})


# -------------------- SHARED LINKS --------------------
def shared_links(request):
    links = SharedLink.objects.select_related('document', 'user').all()
    return render(request, "admin/shared_link_list.html", {"links": links})


User = get_user_model()
def add_shared_link(request):
    if request.method == "POST":
        document_id = request.POST.get("document")
        document = Document.objects.get(id=document_id)

        # 🔹 Obține instanța reală a userului
        user = User.objects.get(id=request.user.id)

        link_url = f"https://secureshareapp.com/shared/{uuid.uuid4()}"
        expiry_date = timezone.now() + timedelta(days=7)

        SharedLink.objects.create(
            user=user,
            document=document,
            token=uuid.uuid4().hex,
            expires_at=expiry_date,
        )

        return redirect("admin_shared_links")

    documents = Document.objects.all()
    return render(request, "admin/add_shared_link.html", {"documents": documents})

def edit_shared_link(request, pk):
    link = get_object_or_404(SharedLink, pk=pk)

    if request.method == "POST":
        document_id = request.POST.get("document")
        link.document = Document.objects.get(id=document_id)
        link.save()
        return redirect("admin_shared_links")

    documents = Document.objects.all()
    return render(request, "admin/edit_shared_link.html", {"link": link, "documents": documents})

def delete_shared_link(request, pk):
    link = get_object_or_404(SharedLink, pk=pk)
    if request.method == "POST":
        link.delete()
        return redirect("admin_shared_links")
    return render(request, "admin/delete_shared_link.html", {"link": link})