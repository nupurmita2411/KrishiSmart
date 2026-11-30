"""Accounts: register, login, current user."""
import re

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel

from .. import store
from ..auth import current_user, hash_password, make_token, user_out, verify_password

router = APIRouter()


class RegisterIn(BaseModel):
    name: str
    phone: str
    password: str


class LoginIn(BaseModel):
    phone: str
    password: str


# ---------- accounts ----------
@router.post("/api/register")
def register(body: RegisterIn):
    name, phone = body.name.strip(), body.phone.strip()
    if not name:
        raise HTTPException(400, "Please enter your name.")
    if not re.fullmatch(r"01\d{9}", phone):
        raise HTTPException(400, "Phone number must be 11 digits, like 01712345678.")
    if len(body.password) < 6:
        raise HTTPException(400, "Password must be at least 6 characters.")
    with store.lock:
        if store.find("users", phone=phone):
            raise HTTPException(400, "This phone number is already registered. Please log in.")
        user = {"id": store.new_id("users"), "name": name, "phone": phone,
                "password_hash": hash_password(body.password), "role": "farmer"}
        store.db["users"].append(user)
        store.save()
    return {"token": make_token(user), "user": user_out(user)}


@router.post("/api/login")
def login(body: LoginIn):
    user = store.find("users", phone=body.phone.strip())
    if not user or not verify_password(body.password, user["password_hash"]):
        raise HTTPException(400, "Wrong phone number or password.")
    return {"token": make_token(user), "user": user_out(user)}


@router.get("/api/me")
def me(user: dict = Depends(current_user)):
    return user_out(user)
