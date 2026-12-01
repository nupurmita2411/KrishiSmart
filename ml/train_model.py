"""Train the leaf-disease classifier (run this on Kaggle with a GPU).

Datasets to add as Kaggle inputs:
  - Rice Leaf Disease Image Samples (Bacterialblight, Blast, Brownspot, Tungro)
  - Potato Disease Leaf Dataset (PLD)
Edit SOURCES below if your input paths are different, run the file/notebook, then download
krishismart_model.keras and class_names.json from /kaggle/working into the models/ folder.
"""
import json
import os
import random

import numpy as np
import tensorflow as tf
from sklearn.metrics import classification_report, confusion_matrix
from sklearn.model_selection import train_test_split

IMG, BS, CAP = 224, 32, 500   # image size, batch size, max images per class
SOURCES = {
    "rice":   "/kaggle/input/datasets/nirmalsankalana/rice-leaf-disease-image",
    "potato": "/kaggle/input/datasets/rizwan123456789/potato-disease-leaf-datasetpld",
}
SKIP = {"train", "test", "valid", "validation", "val", "images", "data"}

# 1) collect images: class = crop + folder name
by_class = {}
for crop, root in SOURCES.items():
    for dp, _, fn in os.walk(root):
        d = os.path.basename(dp)
        if d.lower() in SKIP:
            continue
        for f in fn:
            if f.lower().endswith((".jpg", ".jpeg", ".png")):
                by_class.setdefault(f"{crop}___{d.replace(' ', '_')}", []).append(os.path.join(dp, f))

files, labels = [], []
class_names = sorted(by_class)
for i, c in enumerate(class_names):
    paths = by_class[c]
    random.seed(42)
    random.shuffle(paths)
    paths = paths[:CAP]
    files += paths
    labels += [i] * len(paths)
    print(c, len(paths))
print("Classes:", len(class_names), "Images:", len(files))

# 2) split 80 / 10 / 10
Xtr, Xtmp, ytr, ytmp = train_test_split(files, labels, test_size=0.2, stratify=labels, random_state=42)
Xva, Xte, yva, yte = train_test_split(Xtmp, ytmp, test_size=0.5, stratify=ytmp, random_state=42)


def load(p, y):
    img = tf.io.read_file(p)
    img = tf.image.decode_image(img, channels=3, expand_animations=False)
    img = tf.image.resize(img, (IMG, IMG))
    img.set_shape((IMG, IMG, 3))
    return img, y


def make_ds(X, y, train=False):
    ds = tf.data.Dataset.from_tensor_slices((X, y))
    if train:
        ds = ds.shuffle(len(X), seed=42)
    return ds.map(load, num_parallel_calls=tf.data.AUTOTUNE).batch(BS).prefetch(tf.data.AUTOTUNE)


train_ds, val_ds, test_ds = make_ds(Xtr, ytr, True), make_ds(Xva, yva), make_ds(Xte, yte)

# 3) model: MobileNetV2 transfer learning. Preprocessing is INSIDE the model, so the website
#    can send raw 0-255 pixels (no mismatch between training and serving).
base = tf.keras.applications.MobileNetV2(input_shape=(IMG, IMG, 3), include_top=False, weights="imagenet")
base.trainable = False

inp = tf.keras.Input((IMG, IMG, 3))
x = tf.keras.layers.RandomFlip("horizontal_and_vertical")(inp)
x = tf.keras.layers.RandomRotation(0.1)(x)
x = tf.keras.layers.RandomZoom(0.1)(x)
x = tf.keras.layers.Rescaling(1 / 127.5, offset=-1)(x)
x = base(x, training=False)
x = tf.keras.layers.GlobalAveragePooling2D()(x)
x = tf.keras.layers.Dropout(0.3)(x)
out = tf.keras.layers.Dense(len(class_names), activation="softmax")(x)
model = tf.keras.Model(inp, out)

model.compile(optimizer=tf.keras.optimizers.Adam(1e-3), loss="sparse_categorical_crossentropy", metrics=["accuracy"])
model.fit(train_ds, validation_data=val_ds, epochs=5)

# 4) fine-tune the last layers
base.trainable = True
for layer in base.layers[:-30]:
    layer.trainable = False
model.compile(optimizer=tf.keras.optimizers.Adam(1e-5), loss="sparse_categorical_crossentropy", metrics=["accuracy"])
model.fit(train_ds, validation_data=val_ds, epochs=4)

# 5) evaluate on unseen test images
print("Test:", model.evaluate(test_ds))
pred = np.argmax(model.predict(test_ds), axis=1)
print(classification_report(yte, pred, target_names=class_names))
print(confusion_matrix(yte, pred))

# 6) save
model.save("/kaggle/working/krishismart_model.keras")
json.dump(class_names, open("/kaggle/working/class_names.json", "w"))
