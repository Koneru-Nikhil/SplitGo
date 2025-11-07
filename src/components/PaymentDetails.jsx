// PaymentDetails.jsx
import React, { useState } from 'react';

function PaymentDetails() {
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiryMM, setExpiryMM] = useState('');
  const [expiryYY, setExpiryYY] = useState('');
  const [cvv, setCvv] = useState('');
  const [mobileError, setMobileError] = useState('');

  const handleContinue = () => {
    if (!/^\d{10}$/.test(mobile)) {
      setMobileError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setMobileError('');
    console.log('Email:', email, 'Mobile:', mobile);
  };

  const handlePayment = () => {
    console.log('Card Number:', cardNumber, 'Name:', cardName, 'Expiry:', expiryMM + '/' + expiryYY, 'CVV:', cvv);
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ marginBottom: '20px' }}>
        <div style={{ backgroundColor: '#00008B', color: 'white', padding: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p>Share your Contact Details</p>
          <button style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>▼</button>
        </div>
        <div style={{ padding: '10px', display: 'flex', alignItems: 'center' }}>
          <input
            type="email"
            placeholder="powerrangersben10@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ padding: '8px', marginRight: '10px', flex: '1' }}
          />
          <input
            type="text"
            placeholder="+91"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            style={{ padding: '8px', marginRight: '10px', width: '80px' }}
          />
          <button onClick={handleContinue} style={{ backgroundColor: '#D11141', color: 'white', border: 'none', padding: '8px 15px', cursor: 'pointer' }}>CONTINUE</button>
        </div>
        {mobileError && <p style={{ color: 'red' }}>{mobileError}</p>}
      </div>

      <div style={{ marginBottom: '20px' }}>
        <div style={{ backgroundColor: '#00008B', color: 'white', padding: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p>Unlock offers or Apply Promocodes</p>
          <button style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>▼</button>
        </div>
      </div>

      <div>
        <div style={{ backgroundColor: '#00008B', color: 'white', padding: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p>Payment options</p>
          <button style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>▼</button>
        </div>
        <div style={{ display: 'flex' }}>
          <div style={{ width: '200px', padding: '10px' }}>
            <p>QuikPay</p>
            <p>Pay by any UPI App</p>
            <p>Debit/Credit Card</p>
            <p>Net Banking</p>
            <p>Mobile Wallets</p>
            <p>Gift Voucher</p>
            <p>Redeem Points</p>
          </div>
          <div style={{ flex: '1', padding: '10px' }}>
            <div style={{ border: '1px solid #ddd', padding: '10px', backgroundColor: '#f0f0f0' }}>
              <input
                type="text"
                placeholder="Enter Your Card Number"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                style={{ padding: '8px', marginBottom: '10px', width: '100%' }}
              />
              <input
                type="text"
                placeholder="Name on the card"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                style={{ padding: '8px', marginBottom: '10px', width: '100%' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <input
                  type="text"
                  placeholder="MM"
                  value={expiryMM}
                  onChange={(e) => setExpiryMM(e.target.value)}
                  style={{ padding: '8px', width: '45%' }}
                />
                <input
                  type="text"
                  placeholder="YY"
                  value={expiryYY}
                  onChange={(e) => setExpiryYY(e.target.value)}
                  style={{ padding: '8px', width: '45%' }}
                />
                <input
                  type="text"
                  placeholder="CVV"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value)}
                  style={{ padding: '8px', width: '45%' }}
                />
              </div>
            </div>
            <button onClick={handlePayment} style={{ backgroundColor: '#D11141', color: 'white', border: 'none', padding: '8px 15px', marginTop: '10px', width: '100%' }}>MAKE PAYMENT</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PaymentDetails;