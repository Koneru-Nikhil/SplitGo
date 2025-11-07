// HotelBooking.jsx
import React, { useState } from 'react';

function HotelBooking({ onHotelChange }) {
  const [hotelName, setHotelName] = useState('');

  const handleChange = (e) => {
    setHotelName(e.target.value);
    onHotelChange(e.target.value); // Pass the value up to the parent component
  };

  return (
    <div>
      <h3>Hotel Booking</h3>
      <input
        type="text"
        placeholder="Hotel Name"
        value={hotelName}
        onChange={handleChange}
        style={{ display: 'block', marginBottom: '10px', padding: '10px', width: '300px' }}
      />
    </div>
  );
}

export default HotelBooking;