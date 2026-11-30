# KrishiSmart

**A web platform for crop disease detection and local farmers' support.**
CSE 451 (Software Engineering), Independent University, Bangladesh, Autumn 2026.

Farmers photograph a rice or potato leaf, get the disease name with simple remedy steps, and check daily market prices before they sell. The site works in English and Bangla on phones and computers.

## Features

- Register and log in with a mobile number
- Leaf photo upload with disease name, symptoms, remedy and a confidence score
- "Not sure" warning when the AI is not confident (below 70%)
- Market prices by crop and market, with lowest and highest price
- History of past photos and results
- Admin dashboard to manage prices, remedies and users
- English and Bangla interface

## How it works

1. The farmer uploads a JPG or PNG photo (up to 5 MB).
2. A MobileNetV2 CNN, trained on Kaggle rice and potato leaf datasets, classifies it into one of 7 classes (rice: bacterial leaf blight, blast, brown spot, tungro; potato: early blight, late blight, healthy).
3. The result and the remedy text are shown and saved in the farmer's history.

## Technology

| Part | Technology |
|---|---|
| Website | HTML, CSS, JavaScript |
| Server | FastAPI (Python), token-based login |
| AI model | TensorFlow / Keras (MobileNetV2) |
| Storage | JSON file (`data/`) and a local `uploads/` folder |

## Run it

```
python -m venv .venv
.venv\Scripts\activate          (Windows)   or   source .venv/bin/activate   (Mac/Linux)
pip install -r requirements.txt
python seed.py
python -m uvicorn app.main:app
```

Open http://127.0.0.1:8000. Test admin login: `01700000000` / `admin123`.
Put `krishismart_model.keras` and `class_names.json` in the `models/` folder. Without them the app runs in a clearly marked demo mode.

## Project structure

```
app/            server code (one file per feature in app/routes/)
static/         website (css/ and js/, one file per page)
ml/             model training script
models/         trained model files
seed.py         creates the first data (admin, crops, diseases, sample prices)
```

## Team

| Name | Student ID | Module |
|---|---|---|
| Avijit Roy | 2611974 | Server core, accounts and login, website core, login and home pages |
| Fariha Mirza | 2231538 | AI model, disease detection, check-plant and history pages |
| Mitanur Khandokar Nupur | 2231236 | Market prices module, About page |
| Md Sabbir Hosen | 2221327 | Admin dashboard |

## Limitations

- Dataset photos are clean, so accuracy on real field photos may be lower.
- Only rice and potato (7 classes) are covered.
- Prices are entered by the admin and are not live market data. The prices supplied for testing are sample values.
- Remedy text is general advice. Ask an agriculture officer about medicine and doses.
- JSON storage is for the prototype. A database such as PostgreSQL is planned for real deployment.
