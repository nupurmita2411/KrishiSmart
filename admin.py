"""Admin dashboard: prices, markets, diseases/remedies and users."""
from datetime import date
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel

from .. import store
from ..auth import admin_only, user_out

router = APIRouter()


class PriceIn(BaseModel):
    crop_id: int
    market_id: int
    price_per_kg: float
    price_date: Optional[date] = None


class MarketIn(BaseModel):
    name: str
    district: Optional[str] = ""


class DiseaseIn(BaseModel):
    name: str
    symptoms: str
    remedy: str


# ---------- admin ----------
@router.post("/api/admin/prices")
def admin_add_price(body: PriceIn, admin: dict = Depends(admin_only)):
    if body.price_per_kg <= 0:
        raise HTTPException(400, "Price must be more than 0.")
    with store.lock:
        if not store.find("crops", id=body.crop_id) or not store.find("markets", id=body.market_id):
            raise HTTPException(400, "Crop or market not found.")
        store.db["prices"].append({
            "id": store.new_id("prices"), "crop_id": body.crop_id, "market_id": body.market_id,
            "price_per_kg": body.price_per_kg,
            "price_date": (body.price_date or date.today()).isoformat(),
            "updated_by": admin["id"],
        })
        store.save()
    return {"ok": True}


@router.delete("/api/admin/prices/{price_id}")
def admin_delete_price(price_id: int, admin: dict = Depends(admin_only)):
    with store.lock:
        p = store.find("prices", id=price_id)
        if not p:
            raise HTTPException(404, "Price not found.")
        store.db["prices"].remove(p)
        store.save()
    return {"ok": True}


@router.post("/api/admin/markets")
def admin_add_market(body: MarketIn, admin: dict = Depends(admin_only)):
    if not body.name.strip():
        raise HTTPException(400, "Please enter the market name.")
    with store.lock:
        store.db["markets"].append({"id": store.new_id("markets"), "name": body.name.strip(),
                                    "district": (body.district or "").strip()})
        store.save()
    return {"ok": True}


@router.get("/api/admin/diseases")
def admin_diseases(admin: dict = Depends(admin_only)):
    rows = []
    for d in store.db["diseases"]:
        c = store.find("crops", id=d["crop_id"])
        rows.append({"id": d["id"], "crop": c["name"] if c else "", "label": d["label"], "name": d["name"],
                     "symptoms": d.get("symptoms") or "", "remedy": d.get("remedy") or ""})
    return sorted(rows, key=lambda r: (r["crop"], r["name"]))


@router.put("/api/admin/diseases/{disease_id}")
def admin_update_disease(disease_id: int, body: DiseaseIn, admin: dict = Depends(admin_only)):
    with store.lock:
        d = store.find("diseases", id=disease_id)
        if not d:
            raise HTTPException(404, "Disease not found.")
        d["name"], d["symptoms"], d["remedy"] = body.name.strip(), body.symptoms.strip(), body.remedy.strip()
        store.save()
    return {"ok": True}


@router.get("/api/admin/users")
def admin_users(admin: dict = Depends(admin_only)):
    return [user_out(u) for u in sorted(store.db["users"], key=lambda u: u["id"])]


@router.delete("/api/admin/users/{user_id}")
def admin_delete_user(user_id: int, admin: dict = Depends(admin_only)):
    if user_id == admin["id"]:
        raise HTTPException(400, "You cannot delete your own account.")
    with store.lock:
        u = store.find("users", id=user_id)
        if not u:
            raise HTTPException(404, "User not found.")
        store.db["users"].remove(u)
        store.db["diagnoses"] = [d for d in store.db["diagnoses"] if d["user_id"] != user_id]
        store.save()
    return {"ok": True}
