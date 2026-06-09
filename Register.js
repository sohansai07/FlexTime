import React, { useState } from 'react';

const API = 'http://localhost:5000';

export default function Register({ onSwitch }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async () => {
    const res = await fetch(`${API}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });
    const data = await res.json();
    setMessage(data.message || data.error);
  };

  return (
    <div style={{ maxWidth: '400px', margin: '5rem auto', padding: '2rem', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2>Create Account</h2>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} style={{ width: '100%', marginBottom: '1rem', padding: '0.5rem' }} />
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} style={{ width: '100%', marginBottom: '1rem', padding: '0.5rem' }} />
      <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} style={{ width: '100%', marginBottom: '1rem', padding: '0.5rem' }} />
      <button onClick={handleSubmit} style={{ width: '100%', padding: '0.75rem', background: '#0057b8', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
        Register
      </button>
      <p style={{ textAlign: 'center', marginTop: '1rem' }}>
        Have an account? <span onClick={onSwitch} style={{ color: '#0057b8', cursor: 'pointer' }}>Login</span>
      </p>
    </div>
  );
}
