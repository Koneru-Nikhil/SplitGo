import React, { useState } from 'react';
import backgroundImage from '../assets/image2.jpg';

function Login({ setIsLoggedIn }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    const token = 'your_generated_token';
    localStorage.setItem('token', token);
    setIsLoggedIn(true);
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '10px',
        padding: '20px',
        backgroundImage: `url(${backgroundImage})`, // ✅ fixed here
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '100vh',
        color: 'white',
        justifyContent: 'center',
      }}
    >
      <h1>Login</h1>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{
          padding: '10px',
          width: '200px',
          borderRadius: '5px',
          border: '1px solid #ccc',
          backgroundColor: 'rgba(255, 255, 255, 0.7)',
        }}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{
          padding: '10px',
          width: '200px',
          borderRadius: '5px',
          border: '1px solid #ccc',
          backgroundColor: 'rgba(255, 255, 255, 0.7)',
        }}
      />
      <button
        onClick={handleLogin}
        style={{
          padding: '10px 20px',
          backgroundColor: '#007BFF',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          marginTop: '10px',
        }}
      >
        Login
      </button>
    </div>
  );
}

export default Login;
