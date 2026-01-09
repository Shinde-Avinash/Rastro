import { useEffect, useState } from 'react';
import axios from 'axios';

const Offers = () => {
  const [offers, setOffers] = useState([]);
  const [selectedOffer, setSelectedOffer] = useState(null);

  useEffect(() => {
     axios.get('http://localhost:5000/api/offers')
       .then(res => setOffers(res.data))
       .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1 style={{ marginBottom: '2rem', fontSize: '2rem', color: 'var(--text-primary)' }}>Offers for You</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
        {offers.map((offer, idx) => (
          <div 
            key={idx} 
            onClick={() => setSelectedOffer(offer)}
            style={{ 
              background: `linear-gradient(135deg, ${offer.color} 0%, #2a2a2a 100%)`,
              borderRadius: '20px', 
              padding: '2rem', 
              color: '#fff', 
              position: 'relative', 
              overflow: 'hidden',
              cursor: 'pointer',
              boxShadow: '0 10px 20px rgba(0,0,0,0.3)',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              height: '250px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 15px 30px rgba(0,0,0,0.5)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.3)'; }}
          >
             {/* Decorative Background Circle */}
             <div style={{position: 'absolute', top: '-50px', right: '-50px', width: '200px', height: '200px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%'}}></div>
             
             <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem', fontWeight: 'bold', zIndex: 1, textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>{offer.title}</h2>
             <h3 style={{ fontSize: '3rem', fontWeight: '900', zIndex: 1, textShadow: '0 4px 8px rgba(0,0,0,0.3)' }}>{offer.discount}</h3>
             <p style={{ marginTop: '1rem', opacity: 0.9, zIndex: 1, fontSize: '0.9rem' }}>Tap for details</p>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedOffer && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          background: 'rgba(0,0,0,0.8)',
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          zIndex: 1000,
          backdropFilter: 'blur(5px)'
        }} onClick={() => setSelectedOffer(null)}>
          <div style={{
            background: 'var(--bg-card)', 
            padding: '2.5rem', 
            borderRadius: '20px', 
            maxWidth: '500px', 
            width: '90%', 
            textAlign: 'center',
            border: '1px solid rgba(255,255,255,0.1)',
            boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
            transform: 'scale(1)',
            animation: 'fadeIn 0.2s ease-out'
          }} onClick={e => e.stopPropagation()}>
            <h2 style={{ fontSize: '2rem', color: selectedOffer.color, marginBottom: '1rem' }}>{selectedOffer.title}</h2>
            <div style={{ fontSize: '4rem', fontWeight: 'bold', marginBottom: '1.5rem', background: `linear-gradient(45deg, ${selectedOffer.color}, #fff)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              {selectedOffer.discount}
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '2rem' }}>
              {selectedOffer.description}
            </p>
            <button 
              onClick={() => setSelectedOffer(null)}
              style={{
                padding: '12px 30px',
                background: selectedOffer.color,
                color: '#fff',
                border: 'none',
                borderRadius: '10px',
                fontSize: '1rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                boxShadow: `0 5px 15px ${selectedOffer.color}66`
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Offers;
