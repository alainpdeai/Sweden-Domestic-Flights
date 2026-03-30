import sys
from pathlib import Path
from fastapi import FastAPI, Query
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

BASE_DIR = Path(__file__).resolve().parent.parent
FRONTEND_DIR = BASE_DIR / "frontend"
sys.path.insert(0, str(BASE_DIR / "backend"))

from services.swedavia import get_departures, filter_domestic_flights

app = FastAPI(title="Sweden Domestic Flight Query")

app.mount("/static", StaticFiles(directory=str(FRONTEND_DIR)), name="static")


@app.get("/")
async def root():
    return FileResponse(str(FRONTEND_DIR / "index.html"))


@app.get("/styles.css")
async def styles():
    return FileResponse(str(FRONTEND_DIR / "styles.css"))


@app.get("/app.js")
async def scripts():
    return FileResponse(str(FRONTEND_DIR / "app.js"))


@app.get("/flights")
def get_flights(airport: str = Query(default="ARN"), date: str = Query(default=None)):
    try:
        data = get_departures(airport, date)
        flights = filter_domestic_flights(data)
        return {"flights": flights}
    except Exception as e:
        return {"error": str(e), "flights": []}
