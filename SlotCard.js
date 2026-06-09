import React from 'react';

export default function SlotCard({ slot, onReserve, onWaitlist }) {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '1rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <div>
        <strong>{slot.date}</strong>
        <p>{slot.start_time} — {slot.end_time}</p>
        <p style={{ color: slot.is_full ? 'red' : 'green' }}>
          {slot.is_full ? 'Full' : `${slot.available_spots} spots available`}
        </p>
      </div>
      <div>
        {slot.is_full
          ? <button onClick={() => onWaitlist(slot.id)} style={{ background: '#f0a500', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }}>
              Join Waitlist
            </button>
          : <button onClick={() => onReserve(slot.id)} style={{ background: '#0057b8', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }}>
              Reserve
            </button>
        }
      </div>
    </div>
  );
}
