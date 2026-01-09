import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNotification } from '../context/NotificationContext';
import { FaUser, FaEdit, FaTrash, FaPlus } from 'react-icons/fa';

// --- REPLACEMENT CONTENT ---
// Since the file is large, I will replace the component logic significantly. Use 'multi_replace_file_content' if targeting specific blocks.
// Wait, 'replace_file_content' is for contiguous blocks. I need to update state, fetch, handlers, and render.
// I will rewrite the whole component to be safe and clean or use chunks.
// Given complexity level 3, I'll replace the body of the component to include new state/handlers and render logic.

// Actually, I can use `multi_replace_file_content` but I only have `replace_file_content` available in this turn? No I have both.
// But the user guidance says "Use this tool ONLY when you are making a SINGLE CONTIGUOUS block of edits".
// I'll use `replace_file_content` on the component body.

// --- REPLACEMENT CONTENT ---
// I will implement pagination state and slicing logic here.

const AdminDashboard = () => {
    const { showNotification } = useNotification();
    const [activeTab, setActiveTab] = useState('reservations');
    
    // Data States
    const [reservations, setReservations] = useState([]);
    const [users, setUsers] = useState([]);
    const [menuItems, setMenuItems] = useState([]);
    const [offers, setOffers] = useState([]);

    // Pagination States
    const [menuPage, setMenuPage] = useState(1);
    const [offerPage, setOfferPage] = useState(1);
    const ITEMS_PER_PAGE = 5;

    // Form States
    const [menuForm, setMenuForm] = useState({ name: '', price: '', category: 'Menu', description: '', image_url: '' });
    const [offerForm, setOfferForm] = useState({ title: '', discount: '', description: '', color: '#4caf50' });
    
    // Edit States
    const [editingMenuItem, setEditingMenuItem] = useState(null); 
    const [editingOfferItem, setEditingOfferItem] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);

    const fetchData = async () => {
        try {
            const [resData, userData, menuData, offerData] = await Promise.all([
                axios.get('http://localhost:5000/api/reservations'),
                axios.get('http://localhost:5000/api/users'),
                axios.get('http://localhost:5000/api/menu-items'),
                axios.get('http://localhost:5000/api/offers')
            ]);
            setReservations(resData.data);
            setUsers(userData.data);
            setMenuItems(menuData.data);
            setOffers(offerData.data);
        } catch (error) {
            console.error("Error fetching admin data", error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // --- PAGINATION HELPERS ---

    const paginate = (items, page) => {
        const start = (page - 1) * ITEMS_PER_PAGE;
        return items.slice(start, start + ITEMS_PER_PAGE);
    };

    const totalPages = (items) => Math.ceil(items.length / ITEMS_PER_PAGE);

    // --- HANDLERS ---

    // RESERVATIONS
    const handleConfirmReservation = async (id) => {
        try {
            await axios.put(`http://localhost:5000/api/reservations/${id}/confirm`);
            showNotification('Reservation Confirmed', 'success');
            fetchData();
        } catch (err) { showNotification('Failed to confirm', 'error'); }
    };

    const handleDeleteReservation = async (id) => {
        if (!confirm("Are you sure you want to delete this reservation?")) return;
        try {
            await axios.delete(`http://localhost:5000/api/reservations/${id}`);
            showNotification('Reservation Deleted', 'success');
            fetchData();
        } catch (err) { showNotification('Failed to delete', 'error'); }
    };

    // MENUS
    const handleAddOrUpdateMenu = async (e) => {
        e.preventDefault();
        try {
            let imageUrl = menuForm.image_url;
            if (selectedFile) {
                const uploadData = new FormData();
                uploadData.append('file', selectedFile);
                const res = await axios.post('http://localhost:5000/api/upload', uploadData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                imageUrl = res.data.url;
            }

            const payload = { ...menuForm, image_url: imageUrl };

            if (editingMenuItem) {
                await axios.put(`http://localhost:5000/api/menu-items/${editingMenuItem}`, payload);
                showNotification('Menu Item Updated', 'success');
            } else {
                await axios.post('http://localhost:5000/api/menu-items', payload);
                showNotification('Menu Item Added', 'success');
            }
            setMenuForm({ name: '', price: '', category: 'Menu', description: '', image_url: '' });
            setEditingMenuItem(null);
            setSelectedFile(null);
            fetchData();
        } catch (err) { showNotification('Operation failed', 'error'); }
    };

    const handleEditMenuClick = (item) => {
        setMenuForm(item);
        setEditingMenuItem(item.id);
        setActiveTab('menus'); // Stay on menu tab
    };

    const handleDeleteMenu = async (id) => {
        if (!confirm("Are you sure?")) return;
        try {
            await axios.delete(`http://localhost:5000/api/menu-items/${id}`);
            showNotification('Item Deleted', 'success');
            fetchData();
        } catch (err) { showNotification('Delete failed', 'error'); }
    };

    // OFFERS
    const handleAddOrUpdateOffer = async (e) => {
        e.preventDefault();
        try {
            if (editingOfferItem) {
                await axios.put(`http://localhost:5000/api/offers/${editingOfferItem}`, offerForm);
                showNotification('Offer Updated', 'success');
            } else {
                await axios.post('http://localhost:5000/api/offers', offerForm);
                showNotification('Offer Created', 'success');
            }
            setOfferForm({ title: '', discount: '', description: '', color: '#4caf50' });
            setEditingOfferItem(null);
            fetchData();
        } catch (err) { showNotification('Failed to save offer', 'error'); }
    };

    const handleEditOfferClick = (offer) => {
        setOfferForm(offer);
        setEditingOfferItem(offer.id);
        setActiveTab('offers'); // Stay on same tab, but maybe scroll to form?
    };

    const handleDeleteOffer = async (id) => {
        if (!confirm("Delete this offer?")) return;
        try {
            await axios.delete(`http://localhost:5000/api/offers/${id}`);
            showNotification('Offer Deleted', 'success');
            fetchData();
        } catch (err) { showNotification('Failed to delete offer', 'error'); }
    };

    // USERS
    const handleRoleUpdate = async (user) => {
        const newRole = user.role === 'admin' ? 'user' : 'admin';
        if (!confirm(`Change role of ${user.name} to ${newRole}?`)) return;
        try {
            await axios.put(`http://localhost:5000/api/users/${user.id}`, { role: newRole });
            showNotification(`User role updated to ${newRole}`, 'success');
            fetchData();
        } catch (err) { showNotification('Failed to update role', 'error'); }
    };

    const handleDeleteUser = async (id) => {
        if (!confirm("Are you sure you want to delete this user? This cannot be undone.")) return;
        try {
            await axios.delete(`http://localhost:5000/api/users/${id}`);
            showNotification('User deleted', 'success');
            fetchData();
        } catch (err) { showNotification('Failed to delete user', 'error'); }
    };

    return (
        <div style={{ color: 'var(--text-primary)', maxWidth: '1000px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Admin Dashboard</h1>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid #333', overflowX: 'auto' }}>
                {['reservations', 'users', 'menus', 'offers'].map(tab => (
                    <button 
                        key={tab}
                        onClick={() => {
                            setActiveTab(tab);
                            // Clear edit states when switching main tabs
                            setEditingMenuItem(null);
                            setMenuForm({ name: '', price: '', category: 'Menu', description: '', image_url: '' });
                            setEditingOfferItem(null);
                            setOfferForm({ title: '', discount: '', description: '', color: '#4caf50' });
                        }}
                        style={{
                            background: activeTab === tab ? 'var(--accent-blue)' : 'transparent',
                            color: activeTab === tab ? 'white' : 'var(--text-secondary)',
                            border: 'none',
                            padding: '10px 20px',
                            cursor: 'pointer',
                            borderRadius: '5px 5px 0 0',
                            fontWeight: 'bold',
                            textTransform: 'capitalize',
                            whiteSpace: 'nowrap'
                        }}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Content */}
            <div style={{ minHeight: '400px' }}>
                
                {/* RESERVATIONS */}
                {activeTab === 'reservations' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {reservations.map(res => (
                            <div key={res.id} style={{ background: 'var(--bg-sidebar)', padding: '1.5rem', borderRadius: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <h3 style={{ marginBottom: '5px' }}>{res.name} <span style={{fontSize:'0.8rem', color: '#666'}}>({res.guests} Guests)</span></h3>
                                    <p style={{ color: 'var(--text-secondary)' }}>{new Date(res.date).toLocaleDateString()} at {res.time}</p>
                                    <p style={{ fontSize: '0.9rem', marginTop: '5px' }}>"{res.request}"</p>
                                </div>
                                <div style={{ textAlign: 'right', display: 'flex', gap: '10px', alignItems: 'center' }}>
                                    <div style={{ fontWeight: 'bold', color: res.status === 'Confirmed' ? '#00C851' : '#ffbb33' }}>
                                        {res.status}
                                    </div>
                                    {res.status === 'Pending' && (
                                        <button onClick={() => handleConfirmReservation(res.id)} style={{ background: '#00C851', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}>
                                            Confirm
                                        </button>
                                    )}
                                    <button onClick={() => handleDeleteReservation(res.id)} style={{ background: '#ff4444', color: 'white', border: 'none', padding: '8px', borderRadius: '5px', cursor: 'pointer' }}>
                                        <FaTrash />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* USERS */}
                {activeTab === 'users' && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
                        {users.map(u => (
                            <div key={u.id} style={{ background: 'var(--bg-sidebar)', padding: '1.5rem', borderRadius: '10px', display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
                                <button onClick={() => handleDeleteUser(u.id)} style={{position: 'absolute', top: '10px', right: '10px', background: 'transparent', color: '#ff4444'}}><FaTrash /></button>
                                <img src={u.avatar} style={{ width: '80px', height: '80px', borderRadius: '50%', marginBottom: '1rem' }} />
                                <h3 style={{ fontSize: '1.1rem' }}>{u.name}</h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>{u.email}</p>
                                <button 
                                    onClick={() => handleRoleUpdate(u)}
                                    style={{ 
                                        background: u.role === 'admin' ? '#ff4444' : '#33b5e5', 
                                        color: 'white', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer', fontSize: '0.8rem' 
                                    }}
                                >
                                    Make {u.role === 'admin' ? 'User' : 'Admin'}
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                {/* MENUS MANAGEMENT (Combined List + Form) */}
                {activeTab === 'menus' && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 1fr', gap: '2rem' }}>
                        {/* List */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <h2 style={{marginBottom: '1rem'}}>Current Menu Items</h2>
                            {paginate(menuItems, menuPage).map(item => (
                                <div key={item.id} style={{ background: 'var(--bg-sidebar)', padding: '1rem', borderRadius: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
                                        <img src={item.image_url} style={{width:'50px', height:'50px', borderRadius:'10px', objectFit:'cover'}} />
                                        <div>
                                            <h4 style={{margin:0}}>{item.name}</h4>
                                            <span style={{fontSize:'0.8rem', color:'var(--text-secondary)'}}>{item.category} - {item.price} BDT</span>
                                        </div>
                                    </div>
                                    <div style={{display: 'flex', gap: '10px'}}>
                                        <button onClick={() => handleEditMenuClick(item)} style={{background: '#33b5e5', color:'white', border:'none', padding:'8px', borderRadius:'5px', cursor:'pointer'}}><FaEdit /></button>
                                        <button onClick={() => handleDeleteMenu(item.id)} style={{background: '#ff4444', color:'white', border:'none', padding:'8px', borderRadius:'5px', cursor:'pointer'}}><FaTrash /></button>
                                    </div>
                                </div>
                            ))}

                            {/* Pagination Controls */}
                            {menuItems.length > ITEMS_PER_PAGE && (
                                <div style={{display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '1rem', alignItems: 'center'}}>
                                    <button 
                                        onClick={() => setMenuPage(prev => Math.max(prev - 1, 1))} 
                                        disabled={menuPage === 1}
                                        style={{...btnStyle, opacity: menuPage === 1 ? 0.5 : 1, cursor: menuPage === 1 ? 'not-allowed' : 'pointer'}}
                                    >Prev</button>
                                    <span>Page {menuPage} of {totalPages(menuItems)}</span>
                                    <button 
                                        onClick={() => setMenuPage(prev => Math.min(prev + 1, totalPages(menuItems)))} 
                                        disabled={menuPage === totalPages(menuItems)}
                                        style={{...btnStyle, opacity: menuPage === totalPages(menuItems) ? 0.5 : 1, cursor: menuPage === totalPages(menuItems) ? 'not-allowed' : 'pointer'}}
                                    >Next</button>
                                </div>
                            )}
                        </div>

                        {/* Form */}
                        <div style={{ background: 'var(--bg-sidebar)', padding: '2rem', borderRadius: '15px', height: 'fit-content' }}>
                            <h2 style={{ marginBottom: '1.5rem' }}>{editingMenuItem ? 'Edit Menu Item' : 'Add New Menu Item'}</h2>
                            <form onSubmit={handleAddOrUpdateMenu} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <input value={menuForm.name} onChange={e => setMenuForm({...menuForm, name: e.target.value})} placeholder="Food Name" required style={inputStyle} />
                                <input value={menuForm.price} onChange={e => setMenuForm({...menuForm, price: e.target.value})} placeholder="Price" required type="number" style={inputStyle} />
                                <select value={menuForm.category} onChange={e => setMenuForm({...menuForm, category: e.target.value})} style={inputStyle}>
                                    <option>Trending</option>
                                    <option>Menu</option>
                                </select>
                                <textarea value={menuForm.description} onChange={e => setMenuForm({...menuForm, description: e.target.value})} placeholder="Description" rows="3" style={inputStyle} />
                                
                                <div style={{display: 'flex', flexDirection: 'column', gap: '5px'}}>
                                    <label style={{fontSize: '0.9rem', color: 'var(--text-secondary)'}}>Image (Upload or URL)</label>
                                    <div style={{display: 'flex', gap: '10px', alignItems: 'center'}}>
                                        <input 
                                            type="file" 
                                            accept="image/*"
                                            onChange={(e) => setSelectedFile(e.target.files[0])}
                                            style={{...inputStyle, flex: 1}} 
                                        />
                                        <span style={{color: 'var(--text-secondary)'}}>OR</span>
                                        <input 
                                            value={menuForm.image_url} 
                                            onChange={e => setMenuForm({...menuForm, image_url: e.target.value})} 
                                            placeholder="Image URL" 
                                            style={{...inputStyle, flex: 1}} 
                                        />
                                    </div>
                                    {selectedFile && <p style={{fontSize: '0.8rem', color: '#00C851'}}>Selected: {selectedFile.name}</p>}
                                </div>

                                <button type="submit" style={btnStyle}>{editingMenuItem ? 'Update Item' : 'Add Item'}</button>
                                {editingMenuItem && <button type="button" onClick={() => { setEditingMenuItem(null); setMenuForm({ name: '', price: '', category: 'Menu', description: '', image_url: '' }); setSelectedFile(null); }} style={{...btnStyle, background: '#555', marginTop: '5px'}}>Cancel Edit</button>}
                            </form>
                        </div>
                    </div>
                )}

                {/* OFFERS MANAGEMENT (List + Create/Edit Form) */}
                {activeTab === 'offers' && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 1fr', gap: '2rem' }}>
                        {/* List */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <h2 style={{marginBottom: '1rem'}}>Active Offers</h2>
                            {paginate(offers, offerPage).map(offer => (
                                <div key={offer.id} style={{ background: 'var(--bg-sidebar)', padding: '1rem', borderRadius: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderLeft: `5px solid ${offer.color}` }}>
                                    <div>
                                        <h4 style={{margin:0}}>{offer.title}</h4>
                                        <span style={{fontSize:'0.9rem', fontWeight: 'bold'}}>{offer.discount}</span>
                                    </div>
                                    <div style={{display: 'flex', gap: '10px'}}>
                                        <button onClick={() => handleEditOfferClick(offer)} style={{background: '#33b5e5', color:'white', border:'none', padding:'8px', borderRadius:'5px', cursor:'pointer'}}><FaEdit /></button>
                                        <button onClick={() => handleDeleteOffer(offer.id)} style={{background: '#ff4444', color:'white', border:'none', padding:'8px', borderRadius:'5px', cursor:'pointer'}}><FaTrash /></button>
                                    </div>
                                </div>
                            ))}

                             {/* Pagination Controls */}
                             {offers.length > ITEMS_PER_PAGE && (
                                <div style={{display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '1rem', alignItems: 'center'}}>
                                    <button 
                                        onClick={() => setOfferPage(prev => Math.max(prev - 1, 1))} 
                                        disabled={offerPage === 1}
                                        style={{...btnStyle, opacity: offerPage === 1 ? 0.5 : 1, cursor: offerPage === 1 ? 'not-allowed' : 'pointer'}}
                                    >Prev</button>
                                    <span>Page {offerPage} of {totalPages(offers)}</span>
                                    <button 
                                        onClick={() => setOfferPage(prev => Math.min(prev + 1, totalPages(offers)))} 
                                        disabled={offerPage === totalPages(offers)}
                                        style={{...btnStyle, opacity: offerPage === totalPages(offers) ? 0.5 : 1, cursor: offerPage === totalPages(offers) ? 'not-allowed' : 'pointer'}}
                                    >Next</button>
                                </div>
                            )}
                        </div>

                        {/* Form */}
                        <div style={{ background: 'var(--bg-sidebar)', padding: '2rem', borderRadius: '15px', height: 'fit-content' }}>
                            <h2 style={{ marginBottom: '1.5rem' }}>{editingOfferItem ? 'Edit Offer' : 'Add New Offer'}</h2>
                            <form onSubmit={handleAddOrUpdateOffer} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <input value={offerForm.title} onChange={e => setOfferForm({...offerForm, title: e.target.value})} placeholder="Offer Title" required style={inputStyle} />
                                <input value={offerForm.discount} onChange={e => setOfferForm({...offerForm, discount: e.target.value})} placeholder="Discount Text (e.g., 20% OFF)" required style={inputStyle} />
                                <textarea value={offerForm.description} onChange={e => setOfferForm({...offerForm, description: e.target.value})} placeholder="Description" rows="3" style={inputStyle} />
                                <input value={offerForm.color} onChange={e => setOfferForm({...offerForm, color: e.target.value})} placeholder="Color Hex (e.g., #ff0000)" style={inputStyle} />
                                
                                <button type="submit" style={btnStyle}>{editingOfferItem ? 'Update Offer' : 'Create Offer'}</button>
                                {editingOfferItem && <button type="button" onClick={() => { setEditingOfferItem(null); setOfferForm({ title: '', discount: '', description: '', color: '#4caf50' }); }} style={{...btnStyle, background: '#555', marginTop: '5px'}}>Cancel Edit</button>}
                            </form>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

const inputStyle = {
    padding: '12px',
    borderRadius: '5px',
    border: '1px solid #333',
    background: 'var(--bg-dark)',
    color: 'white'
};

const btnStyle = {
    padding: '12px',
    borderRadius: '5px',
    background: 'var(--accent-blue)',
    color: 'white',
    fontWeight: 'bold',
    border: 'none',
    cursor: 'pointer'
};

export default AdminDashboard;
