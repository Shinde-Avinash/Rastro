import { FaHome, FaUtensils, FaBookOpen, FaTags, FaCalendarAlt, FaCog, FaSignOutAlt } from 'react-icons/fa';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  const menuItems = [
    { icon: FaHome, label: 'Overview', path: '/' },
    { icon: FaUtensils, label: 'Restaurant', path: '/restaurant' },
    { icon: FaBookOpen, label: 'Menus', path: '/menus' },
    { icon: FaTags, label: 'Offers', path: '/offers' },
    { icon: FaCalendarAlt, label: 'Reservation', path: '/reservation' },
    { icon: FaTags, label: 'Favorites', path: '/favorites' },
    { icon: FaUtensils, label: 'Orders', path: '/orders' },
    { icon: FaCog, label: 'Setting', path: '/settings' },
  ];

  if (user?.role === 'admin') {
      menuItems.push({ icon: FaCog, label: 'Admin Panel', path: '/admin' });
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{
      width: '250px',
      backgroundColor: 'var(--bg-sidebar)',
      padding: '2rem',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      borderRight: '1px solid #2a2c3a'
    }}>
      <div>
        <div style={{ marginBottom: '3rem', fontSize: '1.5rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}>
           <span style={{color: 'var(--accent-yellow)'}}>Rastro</span>
        </div>

        <nav>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {menuItems.map((item, index) => (
              <li key={index}>
                <NavLink 
                  to={item.path}
                  style={({ isActive }) => ({
                    display: 'flex',
                    alignItems: 'center',
                    gap: '15px',
                    color: isActive ? 'var(--accent-blue)' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    textDecoration: 'none'
                  })}
                >
                  <item.icon size={18} />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div 
        onClick={handleLogout}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '15px',
          color: 'var(--text-secondary)',
          cursor: 'pointer'
        }}
      >
        <FaSignOutAlt />
        <span>Logout</span>
      </div>
    </div>
  );
};

export default Sidebar;
