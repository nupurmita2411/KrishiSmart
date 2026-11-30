import hashlib
import hmac
import os
import time

import jwt
from fastapi import Depends, Header, HTTPException

from . import store

SECRET = os.environ.get("KRISHI_SECRET", "change-this-secret-before-real-use")
TOKEN_SECONDS = 60 * 60 * 24 * 7  # login lasts 7 days


def hash_password(password: str) -> str:
    salt = os.urandom(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 100_000)
    return salt.hex() + "$" + digest.hex()


def verify_password(password: str, stored: str) -> bool:
    try:
        salt_hex, digest_hex = stored.split("$")
    except ValueError:
        return False
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), bytes.fromhex(salt_hex), 100_000)
    return hmac.compare_digest(digest.hex(), digest_hex)


def make_token(user: dict) -> str:
    payload = {"sub": str(user["id"]), "role": user["role"], "exp": int(time.time()) + TOKEN_SECONDS}
    return jwt.encode(payload, SECRET, algorithm="HS256")


def current_user(authorization: str = Header(None)) -> dict:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(401, "Please log in.")
    try:
        data = jwt.decode(authorization[7:], SECRET, algorithms=["HS256"])
        user = store.find("users", id=int(data["sub"]))
    except Exception:
        raise HTTPException(401, "Your session ended. Please log in again.")
    if user is None:
        raise HTTPException(401, "Account not found. Please log in again.")
    return user


def admin_only(user: dict = Depends(current_user)) -> dict:
    if user["role"] != "admin":
        raise HTTPException(403, "Only the admin can do this.")
    return user


def user_out(u: dict) -> dict:
    """The safe version of a user (never includes the password)."""
    return {"id": u["id"], "name": u["name"], "phone": u["phone"], "role": u["role"]}
