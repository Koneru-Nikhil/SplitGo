import React from 'react';
import backgroundImage from '../assets/image.jpg';

function Home() {
  return (
    <div 
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        height: '100vh', // ✅ Corrected typo here
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        textAlign: 'center',
        padding: '20px'
      }}
    >
      <h1 style={{ 
        fontSize: '3rem', 
        textShadow: '2px 2px 5px rgba(0, 0, 0, 0.5)' 
      }}>
        Welcome to Split & Go!
      </h1>
      <p style={{ 
        fontSize: '1.5rem', 
        maxWidth: '600px', 
        marginTop: '20px',
        textShadow: '1px 1px 3px rgba(0, 0, 0, 0.5)' 
      }}>
        Your ultimate solution for effortless travel expense management. Plan your trips, 
        split costs fairly, and keep track of shared expenses with your group. 
        Enjoy stress-free adventures with Split & Go!
      </p>
    </div>
  );
}

export default Home;
