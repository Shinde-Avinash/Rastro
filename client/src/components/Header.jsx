import { useNavigate } from 'react-router-dom';
import { FaSearch } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useSearch } from '../context/SearchContext';

const Header = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { searchQuery, setSearchQuery } = useSearch();

  return (
    <header style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1.5rem 2rem',
      backgroundColor: 'var(--bg-dark)'
    }}>
      <div style={{ display: 'flex', gap: '2rem' }}>
        {['Article', 'Guide', 'Feed'].map(item => (
          <span 
            key={item} 
            onClick={() => navigate(`/${item.toLowerCase()}`)}
            style={{ color: 'var(--text-secondary)', cursor: 'pointer' }}
          >
            {item}
          </span>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <div style={{
          backgroundColor: 'var(--bg-card)',
          padding: '8px 16px',
          borderRadius: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          <FaSearch color="var(--text-secondary)" />
          <input 
            type="text" 
            placeholder="search here" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-primary)',
              outline: 'none',
              width: '150px'
            }}
          />
        </div>

        {user ? (
            <div 
              onClick={() => navigate('/profile')}
              style={{ display: 'flex', gap: '15px', color: 'var(--text-primary)', cursor: 'pointer', alignItems: 'center' }}
            >
                 <img 
                   src={`${user.avatar || "https://randomuser.me/api/portraits/men/1.jpg"}?t=${new Date().getTime()}`} 
                   alt="Profile" 
                   style={{width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover'}} 
                   onError={(e) => { 
                       console.error("Image Load Failed:", e.target.src);
                       e.target.onerror = null; 
                       e.target.src = "https://randomuser.me/api/portraits/lego/1.jpg"; 
                    }}
                 />
                 <span>Hi {user.name}</span>
            </div>
        ) : (
            <button
              onClick={() => navigate('/login')}
              style={{
                backgroundColor: 'var(--primary-color, #ffc107)',
                color: 'black',
                border: 'none',
                padding: '8px 20px',
                borderRadius: '20px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              Login
            </button>
        )}
      </div>
    </header>
  );
};

export default Header;

