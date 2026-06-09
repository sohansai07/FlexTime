import React, { useState, useEffect } from 'react';
import SlotCard from '../components/SlotCard';

const API = 'http://localhost:5000';

export default function Dashboard({ token, onLogout }) {
  const [slots, setSlots] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch(`${API}/slots/`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(r => r.json())
      .then(setSlots);
  }, [token]);

  const handleReserve = async (slotId) => {
    const res = await fetch(`${API}/reservations/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ slot_id: slotId })
    });
    const data = await res.json();
    setMessage(data.message || data.error);
  };

  const handleWaitlist = async (slotId) => {
    const res = await fetch(`${API}/waitlist/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ slot_id: slotId })
    });
    const data = await res.json();
    setMessage(data.message || data.error);
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>FlexTime 🏋️</h1>
        <button onClick={onLogout}>Logout</button>
      </div>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      <h2>Available Timeslots</h2>
      <div style={{ display: 'grid', gap: '1rem' }}>
        {slots.map(slot => (
          <SlotCard
            key={slot.id}
            slot={slot}
            onReserve={handleReserve}
            onWaitlist={handleWaitlist}
          />
        ))}
      </div>
    </div>
  );
}
