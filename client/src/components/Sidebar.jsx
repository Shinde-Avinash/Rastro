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

  if (user?.role === 'chef') {
      menuItems.push({ icon: FaUtensils, label: 'Chef Dashboard', path: '/chef' });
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
      gap: '1.5rem', // Uniform spacing
      borderRight: '1px solid #2a2c3a',
      height: '100vh', // Ensure full height
      position: 'sticky',
      top: 0
    }}>
      {/* 1. Logo */}
      <div style={{ fontSize: '1.5rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}>
         <span style={{color: 'var(--accent-yellow)'}}>Rastro</span>
      </div>

      {/* 2. Menu Items */}
      <nav>
        <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', listStyle: 'none', padding: 0 }}>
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

      {/* 3. Logout */}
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
        <FaSignOutAlt size={18} />
        <span>Logout</span>
      </div>
    </div>
  );
};

export default Sidebar;
