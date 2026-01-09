import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaUserPlus, FaUser, FaEnvelope, FaLock } from 'react-icons/fa';
import axios from 'axios';
import { useNotification } from '../context/NotificationContext';

const Register = () => {
  const navigate = useNavigate();
  const { showNotification } = useNotification();
  const [formData, setFormData] = useState({
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
        showNotification("Passwords do not match", 'error');
        return;
    }
    
    try {
        await axios.post('http://localhost:5000/api/auth/register', {
            name: formData.name,
            email: formData.email,
            password: formData.password
        });
        showNotification("Registration Successful! Please login.", 'success');
        navigate('/login');
    } catch (err) {
        showNotification(err.response?.data?.error || "Registration failed", 'error');
    }
  };

  return (
    <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #1a1c23 0%, #2c1e1a 100%)' }}>
      <div style={{ 
        display: 'flex', 
        width: '900px', 
        height: '650px', 
        backgroundColor: 'var(--bg-sidebar)', 
        borderRadius: '20px', 
        overflow: 'hidden', 
        boxShadow: '0 20px 50px rgba(0,0,0,0.5)' 
      }}>
        
         {/* Left Side - Image/Decor */}
         <div style={{ flex: 1.1, position: 'relative' }}>
           <img 
             src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1000&auto=format&fit=crop" 
             alt="Chef" 
             style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
           />
           <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to left, var(--bg-sidebar), transparent)' }}></div>
           <div style={{ position: 'absolute', top: '40px', left: '40px', color: 'white', maxWidth: '300px' }}>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '10px', lineHeight: 1.2 }}>Join the <br/> <span style={{color: 'var(--accent-yellow)'}}>Rastro</span> Family</h2>
              <p style={{ opacity: 0.9 }}>Create an account to order, review and book tables.</p>
           </div>
        </div>

        {/* Right Side - Form */}
        <div style={{ flex: 1, padding: '4rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ marginBottom: '2rem', textAlign: 'right' }}>
             <h1 style={{ fontSize: '2.5rem', marginBottom: '10px', color: 'white' }}>Create Account</h1>
             <p style={{ color: 'var(--text-secondary)' }}>Start your culinary journey</p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            
            <div style={{ position: 'relative' }}>
               <FaUser style={{ position: 'absolute', top: '15px', left: '15px', color: '#666' }} />
               <input 
                 type="text" 
                 placeholder="Full Name" 
                 required
                 value={formData.name}
                 onChange={e => setFormData({...formData, name: e.target.value})}
                 style={{ width: '100%', padding: '12px 12px 12px 45px', borderRadius: '10px', border: '1px solid #333', background: 'var(--bg-dark)', color: 'white', outline: 'none' }}
               />
            </div>

            <div style={{ position: 'relative' }}>
               <FaEnvelope style={{ position: 'absolute', top: '15px', left: '15px', color: '#666' }} />
               <input 
                 type="email" 
                 placeholder="Email Address" 
                 required
                 value={formData.email}
                 onChange={e => setFormData({...formData, email: e.target.value})}
                 style={{ width: '100%', padding: '12px 12px 12px 45px', borderRadius: '10px', border: '1px solid #333', background: 'var(--bg-dark)', color: 'white', outline: 'none' }}
               />
            </div>
            
            <div style={{ position: 'relative' }}>
               <FaLock style={{ position: 'absolute', top: '15px', left: '15px', color: '#666' }} />
               <input 
                 type="password" 
                 placeholder="Password" 
                 required
                 value={formData.password}
                 onChange={e => setFormData({...formData, password: e.target.value})}
                 style={{ width: '100%', padding: '12px 12px 12px 45px', borderRadius: '10px', border: '1px solid #333', background: 'var(--bg-dark)', color: 'white', outline: 'none' }}
               />
            </div>

             <div style={{ position: 'relative' }}>
               <FaLock style={{ position: 'absolute', top: '15px', left: '15px', color: '#666' }} />
               <input 
                 type="password" 
                 placeholder="Confirm Password" 
                 required
                 value={formData.confirmPassword}
                 onChange={e => setFormData({...formData, confirmPassword: e.target.value})}
                 style={{ width: '100%', padding: '12px 12px 12px 45px', borderRadius: '10px', border: '1px solid #333', background: 'var(--bg-dark)', color: 'white', outline: 'none' }}
               />
            </div>

            <button type="submit" style={{ 
              padding: '15px', 
              borderRadius: '10px', 
              background: 'var(--accent-yellow)', 
              color: 'black', 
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
              <FaUserPlus /> Sign Up
            </button>
          </form>

          <p style={{ marginTop: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--accent-yellow)', textDecoration: 'none', fontWeight: 'bold' }}>Login</Link>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Register;
