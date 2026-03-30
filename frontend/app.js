const AIRPORTS = {
  'ARN': 'Stockholm Arlanda',
  'BMA': 'Stockholm Bromma',
  'GOT': 'Gothenburg Landvetter',
  'MMX': 'Malmö',
  'LLA': 'Luleå',
  'UME': 'Umeå',
  'VBY': 'Visby',
  'KRN': 'Kiruna',
  'RNB': 'Ronneby',
  'VST': 'Västerås',
  'ORB': 'Örebro',
  'NYO': 'Nyköping'
};

let currentFlights = [];
let currentSort = { column: 'scheduled', asc: true };

document.getElementById('date').valueAsDate = new Date();
document.getElementById('route-date').valueAsDate = new Date();

function showTab(tab) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.add('hidden'));
  
  if (tab === 'airport') {
    document.querySelector('.tab:nth-child(1)').classList.add('active');
    document.getElementById('tab-airport').classList.remove('hidden');
  } else {
    document.querySelector('.tab:nth-child(2)').classList.add('active');
    document.getElementById('tab-route').classList.remove('hidden');
  }
}

function sortFlights(column) {
  if (currentSort.column === column) {
    currentSort.asc = !currentSort.asc;
  } else {
    currentSort.column = column;
    currentSort.asc = true;
  }
  renderFlights(currentFlights);
}

function renderFlights(flights) {
  const flightsList = document.getElementById('flights-list');
  
  const sorted = [...flights].sort((a, b) => {
    let valA, valB;
    
    switch (currentSort.column) {
      case 'flight_id':
        valA = (a.flight_id || '').toLowerCase();
        valB = (b.flight_id || '').toLowerCase();
        break;
      case 'airline':
        valA = (a.airline || '').toLowerCase();
        valB = (b.airline || '').toLowerCase();
        break;
      case 'to':
        valA = (a.to || '').toLowerCase();
        valB = (b.to || '').toLowerCase();
        break;
      case 'terminal':
        valA = a.terminal || '';
        valB = b.terminal || '';
        break;
      case 'gate':
        valA = a.gate || '';
        valB = b.gate || '';
        break;
      case 'scheduled':
        valA = a.scheduled || '';
        valB = b.scheduled || '';
        break;
      case 'status':
        valA = (a.status || '').toLowerCase();
        valB = (b.status || '').toLowerCase();
        break;
      default:
        valA = a.scheduled || '';
        valB = b.scheduled || '';
    }
    
    if (valA < valB) return currentSort.asc ? -1 : 1;
    if (valA > valB) return currentSort.asc ? 1 : -1;
    return 0;
  });

  const getSortIcon = (col) => {
    if (currentSort.column !== col) return ' ↕';
    return currentSort.asc ? ' ↑' : ' ↓';
  };

  let html = `<table class="flights-table">
    <thead>
      <tr>
        <th onclick="sortFlights('flight_id')">Flight${getSortIcon('flight_id')}</th>
        <th onclick="sortFlights('airline')">Airline${getSortIcon('airline')}</th>
        <th onclick="sortFlights('to')">To${getSortIcon('to')}</th>
        <th onclick="sortFlights('terminal')">Terminal${getSortIcon('terminal')}</th>
        <th onclick="sortFlights('gate')">Gate${getSortIcon('gate')}</th>
        <th onclick="sortFlights('scheduled')">Scheduled${getSortIcon('scheduled')}</th>
        <th onclick="sortFlights('status')">Status${getSortIcon('status')}</th>
      </tr>
    </thead>
    <tbody>`;
  
  sorted.forEach(flight => {
    const scheduled = flight.scheduled ? new Date(flight.scheduled).toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' }) : 'N/A';
    html += `<tr>
      <td>${flight.flight_id || 'N/A'}</td>
      <td>${flight.airline || 'N/A'}</td>
      <td>${flight.to || 'N/A'}</td>
      <td>${flight.terminal || '-'}</td>
      <td>${flight.gate || '-'}</td>
      <td>${scheduled}</td>
      <td>${flight.status || 'Unknown'}</td>
    </tr>`;
  });

  html += '</tbody></table>';
  flightsList.innerHTML = html;
}

async function searchAirport() {
  const airport = document.getElementById('airport').value;
  const date = document.getElementById('date').value;

  const loading = document.getElementById('loading');
  const error = document.getElementById('error');
  const flightsList = document.getElementById('flights-list');

  loading.classList.remove('hidden');
  error.classList.add('hidden');
  flightsList.innerHTML = '';

  try {
    const res = await fetch(`/flights?airport=${airport}&date=${date}`);
    
    if (!res.ok) {
      throw new Error(`API Error: ${res.status}`);
    }

    const data = await res.json();
    
    if (data.error) {
      error.textContent = data.error;
      error.classList.remove('hidden');
      return;
    }
    
    if (!data.flights || data.flights.length === 0) {
      flightsList.innerHTML = '<p class="no-flights">No domestic flights found.</p>';
      return;
    }

    currentFlights = data.flights;
    currentSort = { column: 'scheduled', asc: true };
    document.querySelector('#results h2').textContent = `Domestic Departures from ${AIRPORTS[airport]}`;
    renderFlights(currentFlights);

  } catch (err) {
    let msg = err.message;
    if (msg.includes('400')) {
      msg = 'Date is too far in the past. The API only keeps data for recent dates (try today or yesterday).';
    }
    error.textContent = msg;
    error.classList.remove('hidden');
  } finally {
    loading.classList.add('hidden');
  }
}

async function searchRoute() {
  const from = document.getElementById('from-city').value;
  const to = document.getElementById('to-city').value;
  const date = document.getElementById('route-date').value;

  if (from === to) {
    document.getElementById('error').textContent = 'Please select different airports for from and to.';
    document.getElementById('error').classList.remove('hidden');
    return;
  }

  const loading = document.getElementById('loading');
  const error = document.getElementById('error');
  const flightsList = document.getElementById('flights-list');

  loading.classList.remove('hidden');
  error.classList.add('hidden');
  flightsList.innerHTML = '';

  try {
    const res = await fetch(`/flights?airport=${from}&date=${date}`);
    
    if (!res.ok) {
      throw new Error(`API Error: ${res.status}`);
    }

    const data = await res.json();
    
    if (data.error) {
      error.textContent = data.error;
      error.classList.remove('hidden');
      return;
    }
    
    if (!data.flights || data.flights.length === 0) {
      flightsList.innerHTML = '<p class="no-flights">No domestic flights found.</p>';
      return;
    }

    const filteredFlights = data.flights.filter(f => f.to === to);
    
    if (filteredFlights.length === 0) {
      flightsList.innerHTML = `<p class="no-flights">No flights from ${AIRPORTS[from]} to ${AIRPORTS[to]} on this date.</p>`;
      return;
    }

    currentFlights = filteredFlights;
    currentSort = { column: 'scheduled', asc: true };
    document.querySelector('#results h2').textContent = `Flights: ${AIRPORTS[from]} → ${AIRPORTS[to]}`;
    renderFlights(currentFlights);

  } catch (err) {
    let msg = err.message;
    if (msg.includes('400')) {
      msg = 'Date is too far in the past. The API only keeps data for recent dates (try today or yesterday).';
    }
    error.textContent = msg;
    error.classList.remove('hidden');
  } finally {
    loading.classList.add('hidden');
  }
}
