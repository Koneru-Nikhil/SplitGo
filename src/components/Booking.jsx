import React, { useState } from 'react';
import HotelBooking from './HotelBooking';
import FlightBooking from './FlightBooking';

function Booking() {
  const [activeTab, setActiveTab] = useState('flights'); // Default to flights
  const [hotel, setHotel] = useState('');
  const [flight, setFlight] = useState('');
  const [date, setDate] = useState('');

  const handleHotelChange = (hotelName) => {
    setHotel(hotelName);
  };

  const handleFlightChange = (flightName) => {
    setFlight(flightName);
  };

  const handleBooking = () => {
    alert(`Booking Confirmed!\nHotel: ${hotel}\nFlight: ${flight}\nDate: ${date}`);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Book Your Trip</h2>
      <div style={{ display: 'flex', marginBottom: '20px' }}>
        <button
          onClick={() => setActiveTab('flights')}
          style={{
            padding: '10px 20px',
            backgroundColor: activeTab === 'flights' ? '#007BFF' : '#f0f0f0',
            color: activeTab === 'flights' ? 'white' : 'black',
            border: 'none',
            borderRadius: '5px 0 0 5px',
          }}
        >
          Flights
        </button>
        <button
          onClick={() => setActiveTab('hotels')}
          style={{
            padding: '10px 20px',
            backgroundColor: activeTab === 'hotels' ? '#007BFF' : '#f0f0f0',
            color: activeTab === 'hotels' ? 'white' : 'black',
            border: 'none',
            borderRadius: '0 5px 5px 0',
          }}
        >
          Hotels
        </button>
      </div>

      {activeTab === 'flights' && (
        <FlightBooking onFlightChange={handleFlightChange} />
      )}
      {activeTab === 'hotels' && (
        <HotelBooking onHotelChange={handleHotelChange} />
      )}

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        style={{ display: 'block', marginBottom: '10px', padding: '10px', width: '300px' }}
      />
      <button
        onClick={handleBooking}
        style={{ padding: '10px 20px', backgroundColor: 'green', color: 'white', border: 'none', borderRadius: '5px' }}
      >
        Confirm Booking
      </button>
    </div>
  );
}

export default Booking;