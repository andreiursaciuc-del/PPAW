import os
import secrets
from pathlib import Path
from django.conf import settings




def generate_token(nbytes: int = 32) -> str:
# 32 bytes -> 64 hex chars
    return secrets.token_hex(nbytes)




def save_uploaded_file(django_file, subdir: str = "uploads") -> tuple[str, int]:
    base = Path(settings.MEDIA_ROOT) / subdir
    base.mkdir(parents=True, exist_ok=True)
    file_path = base / django_file.name
    with open(file_path, "wb") as f:
        for chunk in django_file.chunks():
            f.write(chunk)
    size = file_path.stat().st_size
    rel_path = os.path.relpath(file_path, settings.MEDIA_ROOT)
    return rel_path.replace("\\", "/"), size