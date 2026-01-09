import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const Settings = () => {
  const [notifications, setNotifications] = useState(true);
  const { theme, toggleTheme } = useTheme();
  
  // Checking exact string 'dark' to set boolean
  const isDarkMode = theme === 'dark';

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--text-primary)' }}>
      <h1 style={{ marginBottom: '2rem', fontSize: '2rem' }}>Settings</h1>
      
      <div style={{ backgroundColor: 'var(--bg-sidebar)', padding: '2rem', borderRadius: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', borderBottom: '1px solid var(--text-secondary)', paddingBottom: '1rem', opacity: 0.8 }}>
           <div>
             <h3>Notifications</h3>
             <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Receive updates and offer alerts</p>
           </div>
           <div 
             onClick={() => setNotifications(!notifications)}
             style={{ width: '50px', height: '26px', background: notifications ? 'var(--accent-blue)' : '#ccc', borderRadius: '20px', position: 'relative', cursor: 'pointer', transition: '0.3s' }}
           >
             <div style={{ width: '20px', height: '20px', background: 'white', borderRadius: '50%', position: 'absolute', top: '3px', left: notifications ? '27px' : '3px', transition: '0.3s', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}></div>
           </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
           <div>
             <h3>Dark Mode</h3>
             <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Enable dark theme for the app</p>
           </div>
           <div 
             onClick={toggleTheme}
             style={{ width: '50px', height: '26px', background: isDarkMode ? 'var(--accent-blue)' : '#ccc', borderRadius: '20px', position: 'relative', cursor: 'pointer', transition: '0.3s' }}
           >
             <div style={{ width: '20px', height: '20px', background: 'white', borderRadius: '50%', position: 'absolute', top: '3px', left: isDarkMode ? '27px' : '3px', transition: '0.3s', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}></div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default Settings;
