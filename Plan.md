# Sweden Domestic Flight Query Web App - Technical Specification

## Project Overview

A web application for querying real-time domestic flight information within Sweden, using the Swedavia FlightInfo API v2.

---

## Architecture

```
Frontend (HTML/CSS/JavaScript)
        ↓
Backend (Python FastAPI)
        ↓
Swedavia FlightInfo API v2
```

---

## Features

### 1. Search by Airport
- Query all domestic departures from a specific Swedish airport
- Supported airports: ARN, BMA, GOT, MMX, LLA, UME, VBY, KRN, RNB, VST, ORB, NYO
- Display flight details: Flight number, Airline, Destination, Terminal, Gate, Scheduled time, Status

### 2. Search by Route
- Query flights between two specific cities
- Filter results by origin and destination airport
- Same display fields as airport search

### 3. Sortable Table
- Click any column header to sort
- Toggle ascending/descending order
- Sortable columns: Flight, Airline, To, Terminal, Gate, Scheduled, Status

### 4. Domestic Flight Filtering
- Automatically filters to show only domestic flights (diIndicator = "D")
- Domestic indicator: "D" = Domestic, "I" = International, "S" = Schengen

---

## API Integration

### Endpoint
```
GET https://api.swedavia.se/flightinfo/v2/{airport}/departures/{date}
```

### Authentication
- Header: `Ocp-Apim-Subscription-Key`
- API key stored in `.env` file (not hardcoded)

### Response Fields Used
| Field | Description |
|-------|-------------|
| flightId | Flight number |
| airlineOperator.name | Airline name |
| airlineOperator.iata | Airline IATA code |
| flightLegIdentifier.arrivalAirportIata | Destination airport IATA |
| departureTime.scheduledUtc | Scheduled departure (UTC) |
| locationAndStatus.terminal | Terminal |
| locationAndStatus.gate | Gate |
| locationAndStatus.flightLegStatusEnglish | Flight status |
| diIndicator | Domestic/International/Schengen indicator |

### API Limitations
- **Data retention**: Only recent dates available (1-2 days)
- **Rate limit**: 10,001 calls per 30 days

---

## Project Structure

```
fly/
├── backend/
│   ├── main.py              # FastAPI application
│   └── services/
│       └── swedavia.py      # API client & filtering logic
├── frontend/
│   ├── index.html           # Main HTML page
│   ├── app.js               # JavaScript logic
│   └── styles.css           # Styling
├── .env                     # API key (not committed)
├── .env.example             # API key template
├── .gitignore               # Git ignore rules
├── requirements.txt         # Python dependencies
└── README.md               # Quick start guide
```

---

## Technology Stack

- **Backend**: Python 3.10+, FastAPI, Uvicorn
- **Frontend**: Vanilla HTML/CSS/JavaScript
- **API Client**: Python requests library
- **Configuration**: python-dotenv

---

## Running the Project

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Configure API key:
```bash
# Edit .env file
SWEDAVIA_API_KEY=your_api_key_here
```

3. Run server:
```bash
uvicorn backend.main:app --reload
```

4. Open browser:
```
http://localhost:8000
```

---

## Future Improvements (Phase 2+)

- Add arrivals search
- Add Redis caching
- Add PostgreSQL database for history
- Flight search by route (city-to-city)
- UI improvements (React/Vue)
- Add Aviationstack for global coverage

---

## Author

Phase 1 - Simple + Working

- No database
- Direct API calls
- Real-time flight data
- Easy to implement

---

## References

- Swedavia Developer Portal: https://apideveloper.swedavia.se/
- API Documentation: https://apideveloper.swedavia.se/documentation
