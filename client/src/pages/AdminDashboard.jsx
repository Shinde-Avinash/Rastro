import { useState, useEffect } from 'react';
import axios from 'axios';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import { useNotification } from '../context/NotificationContext';
import { FaUser, FaEdit, FaTrash, FaPlus, FaMoneyBillWave, FaShoppingBag, FaUsers } from 'react-icons/fa';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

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
    const [activeTab, setActiveTab] = useState('dashboard');
    
    // Data States
    const [stats, setStats] = useState(null);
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
    const [editingUserItem, setEditingUserItem] = useState(null);
    const [userPage, setUserPage] = useState(1);
    const [userForm, setUserForm] = useState({ name: '', email: '', password: '', role: 'user', address: '', phone: '', avatar: '' });
    const [selectedFile, setSelectedFile] = useState(null);

    const fetchData = async () => {
        try {
            const [resData, userData, menuData, offerData, statsData] = await Promise.all([
                axios.get('http://localhost:5000/api/reservations'),
                axios.get('http://localhost:5000/api/users'),
                axios.get('http://localhost:5000/api/menu-items'),
                axios.get('http://localhost:5000/api/offers'),
                axios.get('http://localhost:5000/api/admin/dashboard-stats')
            ]);
            setReservations(resData.data);
            setUsers(userData.data);
            setMenuItems(menuData.data);
            setOffers(offerData.data);
            setStats(statsData.data);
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
        } catch (error) { console.error(error); showNotification('Failed to confirm', 'error'); }
    };

    const handleDeleteReservation = async (id) => {
        if (!confirm("Are you sure you want to delete this reservation?")) return;
        try {
            await axios.delete(`http://localhost:5000/api/reservations/${id}`);
            showNotification('Reservation Deleted', 'success');
            fetchData();
        } catch (error) { console.error(error); showNotification('Failed to delete', 'error'); }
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
        } catch (err) { console.error(err); showNotification('Operation failed', 'error'); }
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
        } catch (err) { console.error(err); showNotification('Delete failed', 'error'); }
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
        } catch (err) { console.error(err); showNotification('Failed to save offer', 'error'); }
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
        } catch (err) { console.error(err); showNotification('Failed to delete offer', 'error'); }
    };

    // USERS
    const handleAddOrUpdateUser = async (e) => {
        e.preventDefault();
        try {
            if (editingUserItem) {
                await axios.put(`http://localhost:5000/api/users/${editingUserItem}`, userForm);
                showNotification('User Updated', 'success');
            } else {
                await axios.post('http://localhost:5000/api/users', userForm);
                showNotification('User Created', 'success');
            }
            setUserForm({ name: '', email: '', password: '', role: 'user', address: '', phone: '', avatar: '' });
            setEditingUserItem(null);
            fetchData();
        } catch (err) { console.error(err); showNotification('Operation failed', 'error'); }
    };

    const handleEditUserClick = (user) => {
        setUserForm({ ...user, password: '' });
        setEditingUserItem(user.id);
    };

    const handleDeleteUser = async (id) => {
        if (!confirm("Are you sure you want to delete this user? This cannot be undone.")) return;
        try {
            await axios.delete(`http://localhost:5000/api/users/${id}`);
            showNotification('User deleted', 'success');
            fetchData();
        } catch (err) { console.error(err); showNotification('Failed to delete user', 'error'); }
    };

    return (
        <div style={{ color: 'var(--text-primary)', maxWidth: '1000px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Admin Dashboard</h1>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid #333', overflowX: 'auto' }}>
                {['dashboard', 'reservations', 'users', 'menus', 'offers'].map(tab => (
                    <button 
                        key={tab}
                        onClick={() => {
                            setActiveTab(tab);
                            setEditingMenuItem(null);
                            setMenuForm({ name: '', price: '', category: 'Menu', description: '', image_url: '' });
                            setEditingOfferItem(null);
                            setOfferForm({ title: '', discount: '', description: '', color: '#4caf50' });
                            setEditingUserItem(null);
                            setUserForm({ name: '', email: '', password: '', role: 'user', address: '', phone: '', avatar: '' });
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

                {/* DASHBOARD STATS */}
                {activeTab === 'dashboard' && stats && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {/* Summary Cards */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                            <div style={cardStyle}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <h3>Total Revenue</h3>
                                    <FaMoneyBillWave size={24} color="#00C851" />
                                </div>
                                <p style={{ fontSize: '1.8rem', fontWeight: 'bold', margin: '10px 0 0' }}>₹ {stats?.totalRevenue?.toLocaleString() ?? 0}</p>
                            </div>
                            <div style={cardStyle}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <h3>Total Orders</h3>
                                    <FaShoppingBag size={24} color="#33b5e5" />
                                </div>
                                <p style={{ fontSize: '1.8rem', fontWeight: 'bold', margin: '10px 0 0' }}>{stats?.totalOrders ?? 0}</p>
                            </div>
                            <div style={cardStyle}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <h3>Total Users</h3>
                                    <FaUsers size={24} color="#ffbb33" />
                                </div>
                                <p style={{ fontSize: '1.8rem', fontWeight: 'bold', margin: '10px 0 0' }}>{stats?.totalUsers ?? 0}</p>
                            </div>
                        </div>

                        {/* Charts Area */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                            <div style={{ ...cardStyle, minHeight: '300px' }}>
                                <h3 style={{marginBottom: '20px'}}>Order Status Distribution</h3>
                                <div style={{ height: '250px', display: 'flex', justifyContent: 'center' }}>
                                    <Pie data={{
                                        labels: Object.keys(stats.statusCounts || {}),
                                        datasets: [{
                                            data: Object.values(stats.statusCounts || {}),
                                            backgroundColor: ['#ffc107', '#2196f3', '#4caf50', '#9e9e9e', '#ff4444'],
                                            borderWidth: 0
                                        }]
                                    }} options={{ maintainAspectRatio: false }} />
                                </div>
                            </div>
                            <div style={cardStyle}>
                                <h3 style={{marginBottom: '15px'}}>Recent Orders</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    {(stats?.recentOrders || []).map(order => (
                                        <div key={order.id} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #444', paddingBottom: '10px' }}>
                                            <div>
                                                <span style={{fontWeight: 'bold'}}>#{order.id}</span>
                                                <span style={{marginLeft: '10px', fontSize: '0.9rem', color: '#ccc'}}>{order.user_name}</span>
                                            </div>
                                            <div style={{textAlign: 'right'}}>
                                                <span style={{display: 'block', color: '#00C851'}}>₹ {order.total_amount}</span>
                                                <span style={{fontSize: '0.8rem', color: '#aaa'}}>{order.status}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                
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

                {/* USERS MANAGEMENT */}
                {activeTab === 'users' && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 1fr', gap: '2rem' }}>
                        {/* List */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <h2 style={{marginBottom: '1rem'}}>Users</h2>
                            {paginate(users, userPage).map(u => (
                                <div key={u.id} style={{ background: 'var(--bg-sidebar)', padding: '1rem', borderRadius: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
                                        <img src={u.avatar} style={{width:'50px', height:'50px', borderRadius:'50px', objectFit:'cover'}} />
                                        <div>
                                            <h4 style={{margin:0}}>{u.name} <span style={{fontSize:'0.7rem', color: u.role==='admin'?'#ff4444':'#33b5e5', border: '1px solid', padding: '2px 5px', borderRadius: '4px', marginLeft: '5px'}}>{u.role}</span></h4>
                                            <span style={{fontSize:'0.8rem', color:'var(--text-secondary)'}}>{u.email}</span>
                                        </div>
                                    </div>
                                    <div style={{display: 'flex', gap: '10px'}}>
                                        <button onClick={() => handleEditUserClick(u)} style={{background: '#33b5e5', color:'white', border:'none', padding:'8px', borderRadius:'5px', cursor:'pointer'}}><FaEdit /></button>
                                        <button onClick={() => handleDeleteUser(u.id)} style={{background: '#ff4444', color:'white', border:'none', padding:'8px', borderRadius:'5px', cursor:'pointer'}}><FaTrash /></button>
                                    </div>
                                </div>
                            ))}

                            {/* Pagination Controls */}
                            {users.length > ITEMS_PER_PAGE && (
                                <div style={{display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '1rem', alignItems: 'center'}}>
                                    <button 
                                        onClick={() => setUserPage(prev => Math.max(prev - 1, 1))} 
                                        disabled={userPage === 1}
                                        style={{...btnStyle, opacity: userPage === 1 ? 0.5 : 1, cursor: userPage === 1 ? 'not-allowed' : 'pointer'}}
                                    >Prev</button>
                                    <span>Page {userPage} of {totalPages(users)}</span>
                                    <button 
                                        onClick={() => setUserPage(prev => Math.min(prev + 1, totalPages(users)))} 
                                        disabled={userPage === totalPages(users)}
                                        style={{...btnStyle, opacity: userPage === totalPages(users) ? 0.5 : 1, cursor: userPage === totalPages(users) ? 'not-allowed' : 'pointer'}}
                                    >Next</button>
                                </div>
                            )}
                        </div>

                        {/* Form */}
                        <div style={{ background: 'var(--bg-sidebar)', padding: '2rem', borderRadius: '15px', height: 'fit-content' }}>
                            <h2 style={{ marginBottom: '1.5rem' }}>{editingUserItem ? 'Edit User' : 'Add New User'}</h2>
                            <form onSubmit={handleAddOrUpdateUser} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <input value={userForm.name} onChange={e => setUserForm({...userForm, name: e.target.value})} placeholder="Full Name" required style={inputStyle} />
                                <input value={userForm.email} onChange={e => setUserForm({...userForm, email: e.target.value})} placeholder="Email Address" type="email" required style={inputStyle} />
                                <input value={userForm.password} onChange={e => setUserForm({...userForm, password: e.target.value})} placeholder={editingUserItem ? "New Password (leave blank to keep)" : "Password"} required={!editingUserItem} type="password" style={inputStyle} />
                                <select value={userForm.role} onChange={e => setUserForm({...userForm, role: e.target.value})} style={inputStyle}>
                                    <option value="user">User</option>
                                    <option value="admin">Admin</option>
                                </select>
                                <input value={userForm.phone} onChange={e => setUserForm({...userForm, phone: e.target.value})} placeholder="Phone Number" style={inputStyle} />
                                <textarea value={userForm.address} onChange={e => setUserForm({...userForm, address: e.target.value})} placeholder="Address" rows="2" style={inputStyle} />
                                <div style={{display: 'flex', flexDirection: 'column', gap: '5px'}}>
                                    <input value={userForm.avatar} onChange={e => setUserForm({...userForm, avatar: e.target.value})} placeholder="Avatar URL" style={inputStyle} />
                                    {userForm.avatar && <img src={userForm.avatar} alt="Preview" style={{width: '40px', height: '40px', borderRadius: '50%', marginTop: '5px'}} />}
                                </div>

                                <button type="submit" style={btnStyle}>{editingUserItem ? 'Update User' : 'Create User'}</button>
                                {editingUserItem && <button type="button" onClick={() => { setEditingUserItem(null); setUserForm({ name: '', email: '', password: '', role: 'user', address: '', phone: '', avatar: '' }); }} style={{...btnStyle, background: '#555', marginTop: '5px'}}>Cancel Edit</button>}
                            </form>
                        </div>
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
                                            <span style={{fontSize:'0.8rem', color:'var(--text-secondary)'}}>{item.category} - ₹ {item.price}</span>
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

const cardStyle = {
    backgroundColor: 'var(--bg-sidebar)',
    padding: '20px',
    borderRadius: '15px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
};

export default AdminDashboard;
