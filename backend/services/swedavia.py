import os
import requests
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("SWEDAVIA_API_KEY")
BASE_URL = "https://api.swedavia.se/flightinfo/v2"


def get_departures(airport: str = "ARN", date: str = None):
    if not date:
        from datetime import datetime
        date = datetime.now().strftime("%Y-%m-%d")
    else:
        date = date.replace("/", "-")

    url = f"{BASE_URL}/{airport}/departures/{date}"

    headers = {
        "Ocp-Apim-Subscription-Key": API_KEY,
        "Accept": "application/json"
    }

    response = requests.get(url, headers=headers, timeout=30)
    response.raise_for_status()

    return response.json()


def filter_domestic_flights(data):
    if not data:
        return []
    
    flights = data.get("flights") or []

    result = []
    for f in flights:
        if f.get("diIndicator") == "D":
            result.append({
                "flight_id": f.get("flightId"),
                "from": f.get("flightLegIdentifier", {}).get("departureAirportIata"),
                "to": f.get("flightLegIdentifier", {}).get("arrivalAirportIata"),
                "scheduled": f.get("departureTime", {}).get("scheduledUtc"),
                "status": f.get("locationAndStatus", {}).get("flightLegStatusEnglish"),
                "terminal": f.get("locationAndStatus", {}).get("terminal"),
                "gate": f.get("locationAndStatus", {}).get("gate"),
                "airline": f.get("airlineOperator", {}).get("name"),
            })

    return result
