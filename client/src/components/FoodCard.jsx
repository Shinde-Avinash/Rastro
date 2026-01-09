import { FaStar } from 'react-icons/fa';

const FoodCard = ({ item }) => {
  return (
    <div style={{ backgroundColor: 'var(--bg-card)', borderRadius: '15px', padding: '15px', position: 'relative' }}>
      <img src={item.image_url} alt={item.name} style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '10px', marginBottom: '10px' }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontSize: '1rem' }}>{item.name}</h3>
          <span style={{ fontWeight: 'bold' }}>{item.price} BDT</span>
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: '2px', color: '#ffc107', margin: '5px 0', fontSize: '12px'}}>
          {[...Array(5)].map((_, i) => <FaStar key={i} color={i < Math.round(item.rating) ? '#ffc107' : '#444'} />)}
      </div>
      <p style={{fontSize: '0.8rem', color: 'var(--text-secondary)'}}>{item.description}</p>
    </div>
  );
};

export default FoodCard;
