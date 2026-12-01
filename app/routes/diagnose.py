"""Disease detection (photo -> AI model -> disease + remedy) and diagnosis history."""
import os
import uuid
from datetime import datetime

from fastapi import APIRouter, Depends, File, HTTPException, UploadFile

from .. import ml, store
from ..auth import current_user
from ..config import UPLOAD_DIR

router = APIRouter()

ALLOWED_TYPES = {"image/jpeg", "image/png"}
MAX_BYTES = 5 * 1024 * 1024  # 5 MB


def startup():
    """Called once when the server starts: load the trained model."""
    ml.load()


def is_healthy(label: str) -> bool:
    return "healthy" in label.lower()


# ---------- disease detection ----------
@router.post("/api/diagnose")
async def diagnose(file: UploadFile = File(...), user: dict = Depends(current_user)):
    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(400, "Only JPG or PNG photos are allowed.")
    data = await file.read()
    if len(data) > MAX_BYTES:
        raise HTTPException(413, "The photo is too big. Maximum size is 5 MB.")

    try:
        result = ml.predict(data)
    except ml.BadImage:
        raise HTTPException(400, "This file is not a valid photo. Please choose another one.")

    ext = ".png" if file.content_type == "image/png" else ".jpg"
    filename = uuid.uuid4().hex + ext
    with open(os.path.join(UPLOAD_DIR, filename), "wb") as f:
        f.write(data)
    image_url = "/uploads/" + filename

    top3 = []
    for label, prob in result["top3"]:
        d = store.find("diseases", label=label)
        top3.append({"label": label, "name": d["name"] if d else label, "probability": round(prob, 3)})

    common = {
        "confidence": round(result["confidence"], 3),
        "image_url": image_url,
        "top3": top3,
        "demo": result["demo"],
    }

    disease = store.find("diseases", label=result["label"])
    sure = result["confidence"] >= ml.THRESHOLD and disease is not None

    with store.lock:
        store.db["diagnoses"].append({
            "id": store.new_id("diagnoses"),
            "user_id": user["id"],
            "disease_id": disease["id"] if sure else None,  # empty = "not sure"
            "image_url": image_url,
            "confidence": result["confidence"],
            "created_at": datetime.now().strftime("%Y-%m-%d %H:%M"),
        })
        store.save()

    if not sure:  # "Not sure" branch of the flowchart
        return {"status": "uncertain", **common}

    crop = store.find("crops", id=disease["crop_id"])
    return {
        "status": "ok",
        "healthy": is_healthy(disease["label"]),
        "disease": {
            "id": disease["id"], "label": disease["label"], "name": disease["name"],
            "crop": crop["name"] if crop else "",
            "symptoms": disease["symptoms"], "remedy": disease["remedy"],
        },
        **common,
    }


@router.get("/api/history")
def history(user: dict = Depends(current_user)):
    mine = [d for d in store.db["diagnoses"] if d["user_id"] == user["id"]]
    mine.sort(key=lambda d: d["id"], reverse=True)
    out = []
    for dg in mine[:100]:
        ds = store.find("diseases", id=dg["disease_id"]) if dg["disease_id"] else None
        out.append({
            "id": dg["id"],
            "image_url": dg["image_url"],
            "confidence": dg["confidence"],
            "created_at": dg["created_at"],
            "label": ds["label"] if ds else None,
            "disease": ds["name"] if ds else None,
            "healthy": bool(ds and is_healthy(ds["label"])),
        })
    return out
