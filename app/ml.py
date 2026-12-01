"""Loads the trained CNN once and predicts a disease from a leaf photo.

If the model files are missing, the app runs in DEMO MODE (fake answers,
clearly marked) so you can still test the website before the model is ready.
"""
import io
import json
import os
import random

import numpy as np
from PIL import Image, ImageOps

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_PATH = os.path.join(BASE_DIR, "models", "krishismart_model.keras")
CLASSES_PATH = os.path.join(BASE_DIR, "models", "class_names.json")

IMG = 224
THRESHOLD = 0.70  # below this confidence -> "not sure, ask an expert"

DEMO_CLASSES = [
    "potato___Early_Blight", "potato___Healthy", "potato___Late_Blight",
    "rice___Bacterialblight", "rice___Blast", "rice___Brownspot", "rice___Tungro",
]

_model = None
CLASSES = []
DEMO_MODE = True


class BadImage(Exception):
    pass


def load():
    global _model, CLASSES, DEMO_MODE
    if os.path.exists(MODEL_PATH) and os.path.exists(CLASSES_PATH):
        import tensorflow as tf  # imported here so demo mode works without TensorFlow

        _model = tf.keras.models.load_model(MODEL_PATH)
        with open(CLASSES_PATH, encoding="utf-8") as f:
            CLASSES = json.load(f)
        DEMO_MODE = False
        print(f"[KrishiSmart] Model loaded. Classes: {len(CLASSES)}")
    else:
        CLASSES = DEMO_CLASSES
        DEMO_MODE = True
        print("[KrishiSmart] WARNING: model files not found in /models -> DEMO MODE (fake results)")


def predict(image_bytes: bytes) -> dict:
    try:
        img = Image.open(io.BytesIO(image_bytes))
        img.load()
        img = ImageOps.exif_transpose(img).convert("RGB")
        img = img.resize((IMG, IMG), Image.Resampling.BILINEAR)
    except Exception:
        raise BadImage()

    if DEMO_MODE:
        rng = random.Random(len(image_bytes))
        n = len(CLASSES)
        top = rng.randrange(n)
        conf = rng.uniform(0.80, 0.97)
        rest = [rng.random() + 0.05 for _ in range(n)]
        rest[top] = 0
        scale = (1 - conf) / sum(rest)
        probs = np.array([conf if i == top else rest[i] * scale for i in range(n)])
    else:
        # The model already contains its own preprocessing, so we send raw 0-255 pixels.
        x = np.expand_dims(np.asarray(img, dtype="float32"), 0)
        probs = _model.predict(x, verbose=0)[0]

    order = np.argsort(probs)[::-1][:3]
    return {
        "label": CLASSES[int(order[0])],
        "confidence": float(probs[order[0]]),
        "top3": [(CLASSES[int(i)], float(probs[i])) for i in order],
        "demo": DEMO_MODE,
    }
