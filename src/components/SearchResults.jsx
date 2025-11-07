// SearchResults.jsx
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function SearchResults() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const navigate = useNavigate();

  const from = searchParams.get('from');
  const to = searchParams.get('to');
  const departureDate = searchParams.get('departureDate');

  const allFlights = [
    {
      airline: 'Air India Express',
      time: '16:15',
      duration: '02h 45m',
      arrival: '19:00',
      price: 6687,
      stops: 'Non Stop',
      fromAirport: 'Hindon Airport',
      departureTime: '16:15',
      arrivalTime: '19:00',
      date: 'Thu, Apr 17',
    },
    {
      airline: 'Air India',
      time: '05:45',
      duration: '02h 55m',
      arrival: '08:40',
      price: 7194,
      stops: 'Non Stop',
      fromAirport: 'Indira Gandhi International Airport',
      departureTime: '05:45',
      arrivalTime: '08:40',
      date: 'Fri, Apr 18',
    },
  ];

  const handleBookNow = () => {
    navigate('/payment-details');
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '20px', backgroundColor: '#f0f0f0', padding: '10px' }}>
        {allFlights.map((flight) => (
          <button
            key={flight.date}
            style={{
              border: 'none',
              padding: '5px 10px',
              cursor: 'pointer',
            }}
          >
            {flight.date}
          </button>
        ))}
      </div>

      <h2>Flights from {from} to {to}</h2>
      {allFlights.map((flight, index) => (
        <div key={index} style={{ border: '1px solid #ddd', padding: '10px', marginBottom: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <strong>{flight.airline}</strong>
              <p>{flight.fromAirport} ({flight.departureTime}) - {to} ({flight.arrivalTime})</p>
            </div>
            <div>
              <p>{flight.duration}</p>
              <p>{flight.stops}</p>
            </div>
            <div>
              <p>₹ {flight.price} per adult</p>
              <button
                onClick={() => navigate('/fare-options')}
                style={{
                  backgroundColor: '#007BFF',
                  color: 'white',
                  border: 'none',
                  padding: '5px 10px',
                  cursor: 'pointer',
                }}
              >
                View Prices
              </button>
              <button
                onClick={handleBookNow}
                style={{
                  backgroundColor: '#D11141',
                  color: 'white',
                  border: 'none',
                  padding: '5px 10px',
                  cursor: 'pointer',
                  marginLeft: '5px',
                }}
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default SearchResults;