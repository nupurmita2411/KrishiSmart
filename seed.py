"""Run once:  python seed.py
Creates the admin account, crops, diseases, markets and SAMPLE prices."""
import random
from datetime import date, timedelta

from app import store
from app.auth import hash_password

if store.db["crops"]:
    print("Data already exists. Nothing changed. (Delete the data folder to start fresh.)")
    raise SystemExit

db = store.db

# --- admin account (CHANGE the password if you ever deploy this) ---
admin_id = store.new_id("users")
db["users"].append({"id": admin_id, "name": "Admin", "phone": "01700000000",
                    "password_hash": hash_password("admin123"), "role": "admin"})

# --- crops ---
crop_ids = {}
for name in ["Rice", "Potato"]:
    crop_ids[name] = store.new_id("crops")
    db["crops"].append({"id": crop_ids[name], "name": name})

# --- diseases: 'label' must match class_names.json exactly ---
DISEASES = [
    ("Potato", "potato___Healthy", "Healthy leaf",
     "No disease signs found.",
     "Your plant looks healthy. Check the leaves every few days and do not let water stand in the field."),
    ("Potato", "potato___Early_Blight", "Early blight",
     "Brown spots with ring-like marks, usually on older lower leaves.",
     "Remove and destroy badly infected leaves. Rotate crops next season. Avoid wetting the leaves when watering. "
     "Ask your local agriculture officer which fungicide to use."),
    ("Potato", "potato___Late_Blight", "Late blight",
     "Dark, water-soaked patches on leaves that spread fast in cool, wet weather.",
     "Act quickly because it spreads fast. Remove infected plants away from the field. Avoid crowded planting and wet "
     "leaves. Contact your agriculture officer at once for the correct fungicide."),
    ("Rice", "rice___Bacterialblight", "Bacterial leaf blight",
     "Water-soaked yellow stripes that start at the leaf tips and edges, then turn white or grey.",
     "Use clean seed and resistant varieties. Do not use too much nitrogen fertilizer. Drain standing water from the "
     "field. Remove infected stubble after harvest."),
    ("Rice", "rice___Blast", "Rice blast",
     "Diamond-shaped spots with grey centers and brown edges on the leaves.",
     "Avoid too much nitrogen fertilizer. Use resistant varieties and healthy seed. Keep water in the field balanced. "
     "Ask your agriculture officer about a suitable fungicide."),
    ("Rice", "rice___Brownspot", "Brown spot",
     "Small round brown spots on the leaves, often when the soil is poor in nutrients.",
     "Improve soil nutrition with balanced fertilizer, including potassium. Use healthy seed. Control weeds and avoid "
     "water stress."),
    ("Rice", "rice___Tungro", "Tungro virus",
     "Yellow-orange leaves and stunted plants. It is spread by green leafhopper insects.",
     "Remove infected plants. Control leafhoppers and plant resistant varieties. Try to plant at the same time as "
     "neighbouring fields. Ask your agriculture officer for local advice."),
]
for crop, label, name, symptoms, remedy in DISEASES:
    db["diseases"].append({"id": store.new_id("diseases"), "crop_id": crop_ids[crop], "label": label,
                           "name": name, "symptoms": symptoms, "remedy": remedy})

# --- markets (examples: edit or add real ones from the admin page) ---
market_ids = []
for name, district in [("Karwan Bazar", "Dhaka"), ("Shyambazar", "Dhaka"), ("Rajshahi Main Market", "Rajshahi")]:
    mid = store.new_id("markets")
    market_ids.append(mid)
    db["markets"].append({"id": mid, "name": name, "district": district})

# --- SAMPLE prices for the last 5 days (fake numbers for testing only!) ---
random.seed(7)
base = {"Rice": 58.0, "Potato": 32.0}
for days_ago in range(5):
    day = (date.today() - timedelta(days=days_ago)).isoformat()
    for cname, cid in crop_ids.items():
        for mid in market_ids:
            db["prices"].append({"id": store.new_id("prices"), "crop_id": cid, "market_id": mid,
                                 "price_per_kg": round(base[cname] * random.uniform(0.9, 1.12), 1),
                                 "price_date": day, "updated_by": admin_id})

store.save()
print("Done. Admin login -> phone: 01700000000   password: admin123")
