// App.jsx
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, Navigate } from 'react-router-dom';
import Home from './components/Home';
import AboutUs from './components/AboutUs';
import CreateGroup from './components/CreateGroup';
import Chat from './components/Chat';
import Login from './components/Login';
import Register from './components/Register';
import GoBudget from './components/GoBudget';
import FamousPlaces from './components/FamousPlaces';
import Booking from './components/Booking';
import SearchResults from './components/SearchResults';
import FareOptions from './components/FareOptions';
import PaymentDetails from './components/PaymentDetails'; // Import PaymentDetails

import './index.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    navigate('/login');
  };

  return (
    <div className="App">
      <nav style={{ background: '#007BFF', padding: '10px' }}>
        <ul style={{ display: 'flex', listStyle: 'none', padding: 0 }}>
          <li style={{ margin: '0 15px' }}>
            <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
              Home
            </Link>
          </li>
          <li style={{ margin: '0 15px' }}>
            <Link to="/about" style={{ color: 'white', textDecoration: 'none' }}>
              About Us
            </Link>
          </li>
          <li style={{ margin: '0 15px' }}>
            <Link to="/gobudget" style={{ color: 'white', textDecoration: 'none' }}>
              GoBudget
            </Link>
          </li>
          <li style={{ margin: '0 15px' }}>
            <Link to="/famous-places" style={{ color: 'white', textDecoration: 'none' }}>
              Famous Places
            </Link>
          </li>
          <li style={{ margin: '0 15px' }}>
            <Link to="/booking" style={{ color: 'white', textDecoration: 'none' }}>
              Booking
            </Link>
          </li>
          {isLoggedIn ? (
            <>
              <li style={{ margin: '0 15px' }}>
                <Link to="/create-group" style={{ color: 'white', textDecoration: 'none' }}>
                  Create Group
                </Link>
              </li>
              <li style={{ margin: '0 15px' }}>
                <Link to="/chat" style={{ color: 'white', textDecoration: 'none' }}>
                  Chat
                </Link>
              </li>
              <li style={{ margin: '0 15px' }}>
                <button
                  onClick={handleLogout}
                  style={{
                    background: 'red',
                    color: 'white',
                    border: 'none',
                    padding: '5px 10px',
                    cursor: 'pointer',
                  }}
                >
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li style={{ margin: '0 15px' }}>
                <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>
                  Login
                </Link>
              </li>
              <li style={{ margin: '0 15px' }}>
                <Link to="/register" style={{ color: 'white', textDecoration: 'none' }}>
                  Register
                </Link>
              </li>
            </>
          )}
        </ul>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/gobudget" element={<GoBudget />} />
        <Route path="/famous-places" element={<FamousPlaces place="Leh Ladakh" />} />
        <Route path="/create-group" element={isLoggedIn ? <CreateGroup /> : <Navigate to="/login" />} />
        <Route path="/chat" element={isLoggedIn ? <Chat /> : <Navigate to="/login" />} />
        <Route path="/login" element={!isLoggedIn ? <Login setIsLoggedIn={setIsLoggedIn} /> : <Navigate to="/" />} />
        <Route path="/register" element={!isLoggedIn ? <Register /> : <Navigate to="/" />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/results" element={<SearchResults />} />
        <Route path="/fare-options" element={<FareOptions />} />
        <Route path="/payment-details" element={<PaymentDetails />} /> {/* Add PaymentDetails route */}
      </Routes>
    </div>
  );
}

export default App;