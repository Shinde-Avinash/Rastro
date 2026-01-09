import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaUser, FaLock, FaSignInAlt } from 'react-icons/fa';
import axios from 'axios';
import { useNotification } from '../context/NotificationContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { showNotification } = useNotification();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { email, password }); 
      
      const { user, token } = res.data;
      login(user, token);
      showNotification(`Welcome back, ${user.name}!`, 'success');
      navigate(user.role === 'admin' ? '/admin' : '/');
    } catch (err) {
      showNotification(err.response?.data?.error || 'Login failed', 'error');
    }
  };

  return (
    <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #1a1c23 0%, #0d0e12 100%)' }}>
      <div style={{ 
        display: 'flex', 
        width: '900px', 
        height: '600px', 
        backgroundColor: 'var(--bg-sidebar)', 
        borderRadius: '20px', 
        overflow: 'hidden', 
        boxShadow: '0 20px 50px rgba(0,0,0,0.5)' 
      }}>
        
        {/* Left Side - Form */}
        <div style={{ flex: 1, padding: '4rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ marginBottom: '2rem' }}>
             <h1 style={{ fontSize: '2.5rem', marginBottom: '10px', color: 'white' }}>Welcome Back</h1>
             <p style={{ color: 'var(--text-secondary)' }}>Please login to your account</p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ position: 'relative' }}>
               <FaUser style={{ position: 'absolute', top: '15px', left: '15px', color: '#666' }} />
               <input 
                 type="email" 
                 placeholder="Email Address" 
                 value={email}
                 onChange={(e) => setEmail(e.target.value)}
                 required
                 style={{ width: '100%', padding: '12px 12px 12px 45px', borderRadius: '10px', border: '1px solid #333', background: 'var(--bg-dark)', color: 'white', outline: 'none' }}
               />
            </div>
            
            <div style={{ position: 'relative' }}>
               <FaLock style={{ position: 'absolute', top: '15px', left: '15px', color: '#666' }} />
               <input 
                 type="password" 
                 placeholder="Password" 
                 value={password}
                 onChange={(e) => setPassword(e.target.value)}
                 required
                 style={{ width: '100%', padding: '12px 12px 12px 45px', borderRadius: '10px', border: '1px solid #333', background: 'var(--bg-dark)', color: 'white', outline: 'none' }}
               />
            </div>

            <button type="submit" style={{ 
              padding: '15px', 
              borderRadius: '10px', 
              background: 'var(--accent-blue)', 
              color: 'white', 
              fontWeight: 'bold', 
              border: 'none', 
              cursor: 'pointer', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '10px',
              fontSize: '1rem',
              marginTop: '1rem'
            }}>
              <FaSignInAlt /> Login
            </button>
          </form>

          <p style={{ marginTop: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
            Don't have an account? <Link to="/register" style={{ color: 'var(--accent-blue)', textDecoration: 'none', fontWeight: 'bold' }}>Register</Link>
          </p>
        </div>

        {/* Right Side - Image/Decor */}
        <div style={{ flex: 1, position: 'relative' }}>
           <img 
             src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1000&auto=format&fit=crop" 
             alt="Restaurant" 
             style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
           />
           <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to right, var(--bg-sidebar), transparent)' }}></div>
           <div style={{ position: 'absolute', bottom: '40px', left: '40px', color: 'white' }}>
              <h2 style={{ fontSize: '2rem', marginBottom: '10px' }}>Exquisite Dining</h2>
              <p style={{ opacity: 0.8 }}>Experience the best food in town.</p>
           </div>
        </div>

      </div>
    </div>
  );
};

export default Login;
