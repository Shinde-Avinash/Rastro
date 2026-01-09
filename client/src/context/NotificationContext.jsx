import { createContext, useContext, useState, useCallback } from 'react';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  const showNotification = useCallback((message, type = 'info') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    }, 3000);
  }, []);

  const removeNotification = (id) => {
      setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <NotificationContext.Provider value={{ showNotification }}>
      {children}
      <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          zIndex: 1000,
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
      }}>
          {notifications.map(n => (
              <div key={n.id} style={{
                  background: n.type === 'error' ? '#ff4444' : n.type === 'success' ? '#00C851' : '#33b5e5',
                  color: 'white',
                  padding: '15px 25px',
                  borderRadius: '10px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  minWidth: '250px',
                  animation: 'slideIn 0.3s ease-out'
              }}>
                  <span>{n.message}</span>
                  <span onClick={() => removeNotification(n.id)} style={{cursor: 'pointer', marginLeft: '10px', fontWeight: 'bold'}}>×</span>
              </div>
          ))}
      </div>
    </NotificationContext.Provider>
  );
};

export const useNotification = () => useContext(NotificationContext);
