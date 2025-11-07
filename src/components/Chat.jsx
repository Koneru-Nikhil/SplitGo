import React, { useState } from 'react';
import backgroundImage from '../assets/image4.jpg'; 

function Chat() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);

  const handleSendMessage = () => {
    if (message.trim()) {
      setMessages([...messages, message]);
      setMessage('');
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
      <h1>Chat</h1>
      
      <div
        style={{
          width: '80%',
          maxWidth: '600px',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          padding: '15px',
          borderRadius: '10px',
          height: '70vh',
          overflowY: 'auto',
          marginBottom: '20px',
        }}
      >
        {messages.length === 0 ? (
          <p style={{ color: 'white' }}>No messages yet. Start the conversation!</p>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              style={{
                margin: '10px 0',
                padding: '10px',
                backgroundColor: 'rgba(255, 255, 255, 0.7)',
                borderRadius: '5px',
                color: 'black',
              }}
            >
              {msg}
            </div>
          ))
        )}
      </div>

      <div style={{ width: '80%', maxWidth: '600px', display: 'flex', gap: '10px' }}>
        <input
          type="text"
          placeholder="Type your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{
            padding: '10px',
            width: '85%',
            borderRadius: '5px',
            border: '1px solid #ccc',
            backgroundColor: 'rgba(255, 255, 255, 0.7)',
          }}
        />
        <button
          onClick={handleSendMessage}
          style={{
            padding: '10px 20px',
            backgroundColor: '#007BFF',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            width: '15%',
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default Chat;
