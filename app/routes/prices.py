"""Market prices: crops, markets and the price list (read-only for farmers)."""
from typing import Optional

from fastapi import APIRouter, Depends

from .. import store
from ..auth import current_user

router = APIRouter()


# ---------- market prices ----------
@router.get("/api/crops")
def crops(user: dict = Depends(current_user)):
    return [{"id": c["id"], "name": c["name"]} for c in sorted(store.db["crops"], key=lambda c: c["name"])]


@router.get("/api/markets")
def markets(user: dict = Depends(current_user)):
    return [{"id": m["id"], "name": m["name"], "district": m["district"]}
            for m in sorted(store.db["markets"], key=lambda m: m["name"])]


@router.get("/api/prices")
def prices(crop_id: Optional[int] = None, market_id: Optional[int] = None,
           user: dict = Depends(current_user)):
    rows = store.db["prices"]
    if crop_id:
        rows = [p for p in rows if p["crop_id"] == crop_id]
    if market_id:
        rows = [p for p in rows if p["market_id"] == market_id]
    rows = sorted(rows, key=lambda p: (p["price_date"], p["id"]), reverse=True)[:200]
    out = []
    for p in rows:
        c = store.find("crops", id=p["crop_id"])
        m = store.find("markets", id=p["market_id"])
        if not c or not m:
            continue
        out.append({
            "id": p["id"], "crop_id": c["id"], "crop": c["name"],
            "market_id": m["id"], "market": m["name"], "district": m["district"],
            "price_per_kg": p["price_per_kg"], "price_date": p["price_date"],
        })
    return out
