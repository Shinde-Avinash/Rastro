import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useNotification } from '../context/NotificationContext';

const Reservation = () => {
  const navigate = useNavigate();
  const { showNotification } = useNotification();
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    time: '',
    guests: '2',
    request: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        await axios.post('http://localhost:5000/api/reservations', formData);
        showNotification(`Reservation Request Sent for ${formData.name}!`, 'success');
        navigate('/');
    } catch (err) {
        console.error(err);
        showNotification('Failed to make reservation', 'error');
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #333',
    backgroundColor: 'var(--bg-dark)',
    color: 'white',
    outline: 'none',
    marginTop: '5px'
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--text-primary)' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Book A Table</h1>
      <form onSubmit={handleSubmit} style={{ backgroundColor: 'var(--bg-sidebar)', padding: '2rem', borderRadius: '15px' }}>
        
        <div style={{ marginBottom: '1.5rem' }}>
          <label>Name</label>
          <input type="text" style={inputStyle} required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
          <div>
             <label>Date</label>
             <input type="date" style={inputStyle} required value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
          </div>
          <div>
             <label>Time</label>
             <input type="time" style={inputStyle} required value={formData.time} onChange={e => setFormData({...formData, time: e.target.value})} />
          </div>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label>Number of Guests</label>
          <select style={inputStyle} value={formData.guests} onChange={e => setFormData({...formData, guests: e.target.value})}>
            {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} People</option>)}
          </select>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label>Special Request</label>
          <textarea rows="4" style={inputStyle} value={formData.request} onChange={e => setFormData({...formData, request: e.target.value})}></textarea>
        </div>

        <button type="submit" style={{ width: '100%', backgroundColor: 'var(--accent-yellow)', color: 'black', padding: '15px', borderRadius: '8px', fontWeight: 'bold', fontSize: '1rem' }}>
          Confirm Reservation
        </button>

      </form>
    </div>
  );
};

export default Reservation;
