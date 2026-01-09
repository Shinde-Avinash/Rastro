import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import axios from 'axios';
import { FaEdit, FaSave, FaTimes, FaCamera } from 'react-icons/fa';

const Profile = () => {
  const { user, login } = useAuth(); 
  const { showNotification } = useNotification();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    avatar: '',
    address: '',
    phone: ''
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  useEffect(() => {
    if (user) {
        setFormData({
            name: user.name || '',
            avatar: user.avatar || '',
            address: user.address || '',
            phone: user.phone || ''
        });
        setPreviewUrl(user.avatar);
    }
  }, [user]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
        setSelectedFile(file);
        setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSave = async () => {
    try {
        let avatarUrl = formData.avatar;

        // Upload file if selected
        if (selectedFile) {
            try {
                const uploadData = new FormData();
                uploadData.append('file', selectedFile);
                const uploadRes = await axios.post('http://localhost:5000/api/upload', uploadData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                avatarUrl = uploadRes.data.url;
            } catch (uploadErr) {
                console.error("Upload Error:", uploadErr);
                showNotification("Image Upload Failed. Saving other details only.", 'warning');
                // Don't return, try to save other details
            }
        }

        const res = await axios.put(`http://localhost:5000/api/users/${user.id}`, {
            ...formData,
            avatar: avatarUrl
        });
        
        login(res.data, localStorage.getItem('token')); // Update context
        showNotification("Profile updated successfully!", 'success');
        setIsEditing(false);
        setSelectedFile(null);
    } catch (err) {
        console.error("Update Error:", err);
        let errorMsg = "Failed to update profile";
        if (err.response) {
            errorMsg = err.response.data.error || `Server Error: ${err.response.status}`;
        } else if (err.request) {
            errorMsg = "Network Error: No response from server";
        } else {
            errorMsg = err.message;
        }
        showNotification(errorMsg, 'error');
        
        // If user not found (404), logout might be appropriate, or just warn
        if (err.response?.status === 404) {
            showNotification("Session invalid or user not found. Please relogin.", 'error');
        }
    }
  };

  if (!user) return <div style={{color:'white'}}>Loading...</div>;

  return (
    <div style={{ color: 'var(--text-primary)', maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2rem' }}>My Profile</h1>
          {!isEditing ? (
              <button 
                onClick={() => setIsEditing(true)}
                style={{ background: 'var(--accent-blue)', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}
              >
                  <FaEdit /> Edit Profile
              </button>
          ) : (
             <div style={{display: 'flex', gap: '10px'}}>
                  <button 
                    onClick={handleSave}
                    style={{ background: '#00C851', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}
                  >
                      <FaSave /> Save
                  </button>
                  <button 
                    onClick={() => {
                        setIsEditing(false);
                        setSelectedFile(null);
                        setPreviewUrl(user.avatar);
                    }}
                    style={{ background: '#ff4444', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}
                  >
                      <FaTimes /> Cancel
                  </button>
             </div>
          )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(250px, 1fr) 2fr', gap: '2rem' }}>
        
        {/* Left Col: Avatar */}
        <div style={{ backgroundColor: 'var(--bg-sidebar)', padding: '2rem', borderRadius: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', height: 'fit-content' }}>
          <div style={{ position: 'relative' }}>
             <img 
               src={previewUrl && previewUrl.startsWith('http') ? `${previewUrl}?t=${new Date().getTime()}` : (previewUrl || 'https://via.placeholder.com/150')} 
               alt="Profile" 
               style={{ width: '150px', height: '150px', borderRadius: '50%', objectFit: 'cover', border: '4px solid var(--accent-blue)', marginBottom: '1rem' }} 
               onError={(e) => e.target.src = 'https://via.placeholder.com/150'}
             />
             {isEditing && (
                 <label style={{
                     position: 'absolute', bottom: '20px', right: '0', 
                     background: 'var(--accent-yellow)', color: 'black', 
                     borderRadius: '50%', width: '40px', height: '40px', 
                     display: 'flex', alignItems: 'center', justifyContent: 'center', 
                     cursor: 'pointer', boxShadow: '0 2px 5px rgba(0,0,0,0.3)'
                 }}>
                     <FaCamera />
                     <input type="file" accept="image/*" onChange={handleFileChange} style={{display: 'none'}} />
                 </label>
             )}
          </div>
          
          <h2 style={{ fontSize: '1.5rem', marginBottom: '5px' }}>{user.name}</h2>
          <span style={{ background: '#333', padding: '5px 15px', borderRadius: '15px', fontSize: '0.8rem', color: '#ccc' }}>{user.role}</span>
        </div>

        {/* Right Col: Details */}
        <div style={{ backgroundColor: 'var(--bg-sidebar)', padding: '2rem', borderRadius: '20px' }}>
            <h3 style={{ borderBottom: '1px solid #333', paddingBottom: '10px', marginBottom: '1.5rem' }}>Personal Information</h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
                <div>
                    <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Full Name</label>
                    {isEditing ? (
                         <input 
                            type="text" 
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            style={inputStyle}
                        />
                    ) : (
                        <p style={{ fontSize: '1.1rem', marginTop: '5px' }}>{user.name}</p>
                    )}
                </div>

                <div>
                    <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Email Address</label>
                    <p style={{ fontSize: '1.1rem', marginTop: '5px' }}>{user.email}</p>
                </div>

                <div>
                    <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Phone</label>
                    {isEditing ? (
                         <input 
                            type="text" 
                            placeholder="+1 234 567 890"
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                            style={inputStyle}
                        />
                    ) : (
                        <p style={{ fontSize: '1.1rem', marginTop: '5px' }}>{user.phone || 'Not Set'}</p>
                    )}
                </div>

                <div>
                    <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Address</label>
                    {isEditing ? (
                         <textarea 
                            rows="3"
                            placeholder="123 Main Street, City"
                            value={formData.address}
                            onChange={(e) => setFormData({...formData, address: e.target.value})}
                            style={inputStyle}
                        />
                    ) : (
                        <p style={{ fontSize: '1.1rem', marginTop: '5px' }}>{user.address || 'Not Set'}</p>
                    )}
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

const inputStyle = {
    width: '100%', 
    padding: '12px', 
    borderRadius: '10px', 
    border: '1px solid #333', 
    background: 'var(--bg-dark)', 
    color: 'white', 
    marginTop: '5px',
    fontSize: '1rem'
};

export default Profile;
