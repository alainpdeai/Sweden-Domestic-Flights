# Sweden Domestic Flight Query Web App (Phase 1)

## API Details

- **API Provider**: Swedavia FlightInfo API v2
- **Endpoint**: `https://api.swedavia.se/flightinfo/v2`
- **Authentication**: Subscription Key (`Ocp-Apim-Subscription-Key` header)
- **API Limit**: 10,001 calls per 30 days (strictly enforced!)

## Quick Start

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Get API key:
   - Register at https://apideveloper.swedavia.se/
   - Go to Products → FlightInfo → Subscribe
   - Copy your key from Profile → Subscriptions

3. Configure API key in `.env`:
```
SWEDAVIA_API_KEY=your_api_key_here
```

4. Run the server:
```bash
python -m uvicorn backend.main:app --reload 
```

5. Open browser:
```
http://localhost:8000
```

## Supported Swedish Airports

| Code | Airport |
|------|---------|
| ARN | Stockholm Arlanda |
| BMA | Stockholm Bromma |
| GOT | Gothenburg Landvetter |
| MMX | Malmö |
| LLA | Luleå |
| UME | Umeå |
| VBY | Visby |
| KRN | Kiruna |
| RNB | Ronneby |
| VST | Västerås |
| ORB | Örebro |
| NYO | Nyköping |
