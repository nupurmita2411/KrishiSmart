"""KrishiSmart server entry point.

Every file inside app/routes/ is one feature. This file finds them automatically,
so adding a new feature file is enough: no edits needed here."""
import importlib
import pkgutil
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

from . import routes
from .config import STATIC_DIR, UPLOAD_DIR

ROUTE_MODULES = [
    importlib.import_module(f"{routes.__name__}.{m.name}")
    for m in pkgutil.iter_modules(routes.__path__)
]


@asynccontextmanager
async def lifespan(app: FastAPI):
    for mod in ROUTE_MODULES:
        if hasattr(mod, "startup"):
            mod.startup()  # for example: load the AI model once
    yield


app = FastAPI(title="KrishiSmart", lifespan=lifespan)

for mod in ROUTE_MODULES:
    if hasattr(mod, "router"):
        app.include_router(mod.router)

# serve uploaded photos and the website (must stay LAST so it does not hide /api routes)
app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")
app.mount("/", StaticFiles(directory=STATIC_DIR, html=True), name="site")
