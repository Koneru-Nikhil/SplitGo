import React from 'react';
import backgroundImage from '../assets/image1.jpg'; 

function AboutUs() {
  return (
    <div 
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        textAlign: 'center',
        padding: '20px'
      }}
    >
      <h1 style={{ fontSize: '3rem', textShadow: '2px 2px 5px rgba(0, 0, 0, 0.5)' }}>
        About Us
      </h1>
      <p style={{ fontSize: '1.5rem', maxWidth: '600px', textShadow: '1px 1px 3px rgba(0, 0, 0, 0.5)' }}>
        At Split & Go, we are dedicated to making travel more enjoyable and stress-free.  
        We understand how managing expenses during a trip can become complicated, 
        especially when traveling in groups. That's why we created a solution to 
        effortlessly split expenses and keep track of costs with ease.
      </p>
      <p style={{ fontSize: '1.2rem', maxWidth: '700px', textShadow: '1px 1px 3px rgba(0, 0, 0, 0.5)' }}>
        Whether you're planning a weekend getaway with friends or a business trip with colleagues, 
        Split & Go ensures that everyone contributes fairly. 
        Our mission is to bring peace of mind to travelers by taking care of all the financial details, 
        so you can focus on the adventure ahead.
      </p>
    </div>
  );
}

export default AboutUs;
