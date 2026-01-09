import { useEffect, useState } from 'react';
import axios from 'axios';

const Reviews = () => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/reviews')
      .then(res => setReviews(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ color: 'var(--text-primary)', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '2rem', fontSize: '2rem' }}>All Reviews</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {reviews.map((review) => (
           <div key={review.id} style={{
               display: 'flex', 
               gap: '15px', 
               backgroundColor: 'var(--bg-sidebar)', 
               padding: '1.5rem', 
               borderRadius: '15px',
               boxShadow: '0 4px 6px rgba(0,0,0,0.2)', // Slightly stronger shadow
               border: '1px solid rgba(255,255,255,0.05)'
           }}>
             <img src={review.user_avatar || 'https://via.placeholder.com/50'} alt={review.user_name} style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover' }} />
             <div style={{flex: 1}}>
               <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '5px' }}>{review.user_name}</h3>
                    <span style={{ fontSize: '0.8rem', color: '#666' }}>{new Date(review.created_at).toLocaleDateString()}</span>
               </div>
               <div style={{ color: '#ffc107', marginBottom: '10px' }}>
                 {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
               </div>
               <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', fontSize: '1rem' }}>{review.comment}</p>
             </div>
           </div>
        ))}
      </div>
    </div>
  );
};

export default Reviews;
