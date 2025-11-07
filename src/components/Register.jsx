import React, { useState } from 'react';
import backgroundImage from '../assets/image2.jpg';

function Register() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleRegister = async () => {
        try {
            const response = await fetch('http://localhost:8080/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username: email, // Assuming email is used as username
                    password: password,
                    roles: ['USER'], // Or any roles you want to assign
                }),
            });

            if (response.ok) {
                console.log('User registered successfully');
                // Optionally, redirect or show a success message
            } else {
                console.error('Registration failed:', response.statusText);
                // Optionally, show an error message to the user
            }
        } catch (error) {
            console.error('Error during registration:', error);
            // Optionally, show an error message to the user
        }
    };

    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '10px',
                padding: '20px',
                backgroundImage: `url(${backgroundImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '100vh',
                color: 'white',
            }}
        >
            <h1>Register</h1>
            <input
                type="text"
                placeholder="First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                style={{
                    padding: '10px',
                    width: '200px',
                    borderRadius: '5px',
                    border: '1px solid #ccc',
                    backgroundColor: 'rgba(255, 255, 255, 0.7)',
                }}
            />
            <input
                type="text"
                placeholder="Last Name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                style={{
                    padding: '10px',
                    width: '200px',
                    borderRadius: '5px',
                    border: '1px solid #ccc',
                    backgroundColor: 'rgba(255, 255, 255, 0.7)',
                }}
            />
            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
            <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                style={{
                    padding: '10px',
                    width: '200px',
                    borderRadius: '5px',
                    border: '1px solid #ccc',
                    backgroundColor: 'rgba(255, 255, 255, 0.7)',
                }}
            />
            <button
                onClick={handleRegister}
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
                Register
            </button>
        </div>
    );
}

export default Register;