"""Very simple storage: everything is kept in one file, data/krishismart.json.
No database program is needed."""
import json
import os
import threading

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_FILE = os.path.join(BASE_DIR, "data", "krishismart.json")

lock = threading.RLock()  # stops two requests from writing at the same moment
db = {}


def _empty():
    return {"users": [], "crops": [], "diseases": [], "markets": [],
            "prices": [], "diagnoses": [], "next_id": {}}


def load():
    global db
    os.makedirs(os.path.dirname(DATA_FILE), exist_ok=True)
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, encoding="utf-8") as f:
            db = json.load(f)
    else:
        db = _empty()


def save():
    tmp = DATA_FILE + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(db, f, ensure_ascii=False, indent=1)
    os.replace(tmp, DATA_FILE)  # safe write: never leaves a half-written file


def new_id(table):
    n = db["next_id"].get(table, 0) + 1
    db["next_id"][table] = n
    return n


def find(table, **conditions):
    for row in db[table]:
        if all(row.get(k) == v for k, v in conditions.items()):
            return row
    return None


load()
