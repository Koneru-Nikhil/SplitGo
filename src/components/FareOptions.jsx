// FareOptions.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

function FareOptions() {
  const navigate = useNavigate();

  const fareOptions = [
    {
      price: '₹ 6,687',
      type: 'XPRESS VALUE',
      baggage: ['7 Kgs Cabin Baggage', '15 Kgs Check-in Baggage'],
      flexibility: ['Cancellation fee starts at ₹ 4,300 (up to 2 hours before departure)', 'Date Change fee starts at ₹ 3,000 up to 2 hrs before departure'],
      seatsMeals: ['Chargeable Seats', 'Chargeable Meals'],
    },
    {
      price: '₹ 7,203',
      type: 'FARE BY SplitGo',
      baggage: ['7 Kgs Cabin Baggage', '15 Kgs Check-in Baggage'],
      flexibility: ['Free Cancellation', 'Free Date Change'],
      seatsMeals: ['Chargeable Seats', 'Chargeable Meals'],
      benefits: 'BENEFITS WORTH ₹ 4,300 INCLUDED',
    },
    {
      price: '₹ 7,527',
      type: 'XPRESS FLEX',
      baggage: ['7 Kgs Cabin Baggage', '15 Kgs Check-in Baggage'],
      flexibility: ['Cancellation fee starts at ₹ 4,300 (up to 2 hours before departure)', 'Free Date Change up to 2 hrs before departure'],
      seatsMeals: ['Chargeable Seats', 'Chargeable Meals'],
    },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
        <h2>4 FARE OPTIONS available for your trip.</h2>
        <button style={{ marginLeft: 'auto', border: 'none', background: 'none', cursor: 'pointer' }}>X</button>
      </div>
      <div style={{ display: 'flex', overflowX: 'auto', gap: '10px' }}>
        {fareOptions.map((option, index) => (
          <div key={index} style={{ border: '1px solid #ddd', padding: '10px', minWidth: '300px' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
              <p style={{ fontWeight: 'bold' }}>GHAZIABAD - BENGALURU</p>
              <p style={{ marginLeft: '10px' }}>Air India Express - Thu, 17 Apr 25</p>
              <p style={{ marginLeft: '10px' }}>Departure at 16:15 - Arrival at 19:00</p>
            </div>
            <div style={{ marginBottom: '10px' }}>
              <p style={{ fontSize: '1.2em', fontWeight: 'bold' }}>{option.price} per adult</p>
              <p>{option.type}</p>
            </div>
            {option.benefits && (
              <div style={{ backgroundColor: '#00008B', color: 'white', padding: '5px', marginBottom: '10px' }}>
                {option.benefits}
              </div>
            )}
            <div style={{ marginBottom: '10px' }}>
              <p style={{ color: '#00008B', fontWeight: 'bold' }}>Baggage</p>
              <ul>
                {option.baggage.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
            <div style={{ marginBottom: '10px' }}>
              <p style={{ color: '#00008B', fontWeight: 'bold' }}>Flexibility</p>
              <ul>
                {option.flexibility.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
            <div style={{ marginBottom: '10px' }}>
              <p style={{ color: '#00008B', fontWeight: 'bold' }}>Seats, Meals & More</p>
              <ul>
                {option.seatsMeals.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <button style={{ backgroundColor: '#007BFF', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}>LOCK NOW</button>
              <button style={{ backgroundColor: '#007BFF', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }} onClick={() => navigate('/payment-details')}>BOOK NOW</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FareOptions;