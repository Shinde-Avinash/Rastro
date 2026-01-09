 import { useFavorites } from '../context/FavoritesContext';
 import { FaStar, FaTrash } from 'react-icons/fa';

 const Favorites = () => {
   const { favorites, removeFavorite } = useFavorites();

   if (favorites.length === 0) {
       return <div style={{textAlign: 'center', marginTop: '50px', color: 'var(--text-secondary)'}}>No favorites yet.</div>;
   }

   return (
     <div style={{ padding: '20px' }}>
       <h2>Your Favorites</h2>
       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px', marginTop: '20px' }}>
         {favorites.map(item => (
           <div key={item.id} style={{ backgroundColor: 'var(--bg-card)', borderRadius: '15px', padding: '15px', position: 'relative' }}>
             <img src={item.image_url} alt={item.name} style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '10px' }} />
             <h3 style={{ marginTop: '10px' }}>{item.name}</h3>
             <p>{item.price}</p>
             <button 
               onClick={() => removeFavorite(item.id)}
               style={{ 
                   position: 'absolute', 
                   top: '10px', 
                   right: '10px', 
                   background: 'rgba(0,0,0,0.6)', 
                   color: 'white', 
                   border: 'none', 
                   padding: '8px', 
                   borderRadius: '50%', 
                   cursor: 'pointer' 
               }}
             >
               <FaTrash />
             </button>
           </div>
         ))}
       </div>
     </div>
   );
 };

 export default Favorites;
