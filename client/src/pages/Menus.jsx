import { useEffect, useState } from 'react';
import axios from 'axios';
import FoodCard from '../components/FoodCard';

const Menus = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Ideally we would have a /api/foods endpoint to get all, but for now we can combine trending + items or just fetch trending as a demo if no specific all-items endpoint exist yet.
    // Let's assume we want to show 'Menu' category items here specifically.
    axios.get('http://localhost:5000/api/menu-items')
      .then(res => {
        setItems(res.data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  if (loading) return <div style={{color: 'white'}}>Loading menu...</div>;

  return (
    <div>
      <h1 style={{ marginBottom: '2rem', fontSize: '2rem' }}>Our Menu</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.5rem' }}>
        {items.map(item => (
          <FoodCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default Menus;
