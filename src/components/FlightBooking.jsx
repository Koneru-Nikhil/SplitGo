import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function FlightBooking() {
  const [from, setFrom] = useState('Delhi');
  const [to, setTo] = useState('Bengaluru');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [travellers, setTravellers] = useState(1);
  const [fareType, setFareType] = useState('regular');

  const navigate = useNavigate();

  const handleSearch = () => {
    const searchParams = new URLSearchParams({
      from,
      to,
      departureDate,
      returnDate,
      travellers,
      fareType,
    });

    navigate(`/results?${searchParams.toString()}`);
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2>Flight Booking</h2>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div>
          <label>From:</label>
          <input
            type="text"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            style={{ width: '150px', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
        </div>
        <div>
          <label>To:</label>
          <input
            type="text"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            style={{ width: '150px', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
        </div>
        <div>
          <label>Departure:</label>
          <input
            type="date" // Corrected input type to 'date'
            value={departureDate}
            onChange={(e) => setDepartureDate(e.target.value)}
            style={{ width: '150px', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
        </div>
        <div>
          <label>Return:</label>
          <input
            type="date" // Corrected input type to 'date'
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
            style={{ width: '150px', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
        </div>
        <div>
          <label>Travellers:</label>
          <input
            type="number" // Corrected input type to 'number'
            value={travellers}
            onChange={(e) => setTravellers(parseInt(e.target.value))}
            style={{ width: '80px', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
        </div>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3>Select a special fare</h3>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <label style={{ marginRight: '15px' }}>
            <input
              type="radio"
              value="regular"
              checked={fareType === 'regular'}
              onChange={() => setFareType('regular')}
            />
            Regular
          </label>
          <label style={{ marginRight: '15px' }}>
            <input
              type="radio"
              value="student"
              checked={fareType === 'student'}
              onChange={() => setFareType('student')}
            />
            Student
          </label>
          <label style={{ marginRight: '15px' }}>
            <input
              type="radio"
              value="seniorCitizen"
              checked={fareType === 'seniorCitizen'}
              onChange={() => setFareType('seniorCitizen')}
            />
            Senior Citizen
          </label>
          <label style={{ marginRight: '15px' }}>
            <input
              type="radio"
              value="armedForces"
              checked={fareType === 'armedForces'}
              onChange={() => setFareType('armedForces')}
            />
            Armed Forces
          </label>
          <label>
            <input
              type="radio"
              value="doctorAndNurses"
              checked={fareType === 'doctorAndNurses'}
              onChange={() => setFareType('doctorAndNurses')}
            />
            Doctor and Nurses
          </label>
        </div>
      </div>

      <button
        onClick={handleSearch}
        style={{ padding: '10px 20px', backgroundColor: '#007BFF', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
      >
        Search
      </button>
    </div>
  );
}

export default FlightBooking;