import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNotification } from '../context/NotificationContext';

const ChefDashboard = () => {
    const [orders, setOrders] = useState([]);
    const { showNotification } = useNotification();
    const [historyPage, setHistoryPage] = useState(1);
    const ITEMS_PER_PAGE = 5;

    const fetchOrders = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/orders');
            setOrders(res.data);
        } catch (error) {
            console.error("Error fetching orders:", error);
        }
    };

    useEffect(() => {
        fetchOrders();
        const interval = setInterval(fetchOrders, 10000); // Poll every 10s
        return () => clearInterval(interval);
    }, []);

    const updateStatus = async (id, status) => {
        try {
            await axios.put(`http://localhost:5000/api/orders/${id}/status`, { status });
            showNotification(`Order status updated to ${status}`, 'success');
            fetchOrders();
        } catch (error) {
            console.error("Error updating status:", error);
            showNotification("Failed to update status", 'error');
        }
    };

    const getStatusColor = (status) => {
        switch(status) {
            case 'Pending': return '#ffc107'; // Yellow
            case 'Preparing': return '#2196f3'; // Blue
            case 'Completed': return '#4caf50'; // Green
            case 'Served': return '#9e9e9e'; // Grey
            default: return 'white';
        }
    };

    // Separate Active vs Served
    const activeOrders = orders.filter(o => o.status !== 'Served');
    const servedOrders = orders.filter(o => o.status === 'Served');

    // Pagination for Served Orders
    const paginatedServed = servedOrders.slice((historyPage - 1) * ITEMS_PER_PAGE, historyPage * ITEMS_PER_PAGE);
    const totalHistoryPages = Math.ceil(servedOrders.length / ITEMS_PER_PAGE);

    return (
        <div style={{ padding: '20px' }}>
            <h1 style={{ marginBottom: '20px' }}>Chef Dashboard</h1>
            
            {/* Active Orders Section */}
            <div style={{ marginBottom: '40px' }}>
                <h2 style={{ marginBottom: '15px' }}>Active Orders ({activeOrders.length})</h2>
                {activeOrders.length === 0 ? (
                    <p style={{color: '#aaa'}}>No active orders.</p>
                ) : (
                    <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
                        {activeOrders.map(order => (
                            <div key={order.id} style={{ 
                                backgroundColor: 'var(--bg-sidebar)', 
                                padding: '20px', 
                                borderRadius: '15px',
                                borderLeft: `5px solid ${getStatusColor(order.status)}`
                            }}>
                                <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}>
                                    <h3 style={{margin: 0}}>Order #{order.id}</h3>
                                    <span style={{
                                        backgroundColor: getStatusColor(order.status), 
                                        color: 'black', 
                                        padding: '2px 8px', 
                                        borderRadius: '5px', 
                                        fontSize: '0.8rem', 
                                        fontWeight: 'bold'
                                    }}>
                                        {order.status}
                                    </span>
                                </div>
                                <p style={{color: '#aaa', fontSize: '0.9rem'}}>User: {order.user_name}</p>
                                <p style={{color: '#aaa', fontSize: '0.9rem'}}>Time: {new Date(order.created_at).toLocaleTimeString()}</p>
                                
                                <div style={{ margin: '15px 0', borderTop: '1px solid #444', borderBottom: '1px solid #444', padding: '10px 0' }}>
                                    {order.items && order.items.map((item, idx) => (
                                        <div key={idx} style={{display: 'flex', justifyContent: 'space-between', marginBottom: '5px'}}>
                                            <span>{item.qty}x {item.name}</span>
                                        </div>
                                    ))}
                                </div>

                                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                                    {order.status === 'Pending' && (
                                        <button onClick={() => updateStatus(order.id, 'Preparing')} style={btnStyle('#2196f3')}>Start Preparing</button>
                                    )}
                                    {order.status === 'Preparing' && (
                                        <button onClick={() => updateStatus(order.id, 'Completed')} style={btnStyle('#4caf50')}>Mark Ready</button>
                                    )}
                                    {order.status === 'Completed' && (
                                        <button onClick={() => updateStatus(order.id, 'Served')} style={btnStyle('#9e9e9e')}>Mark Served</button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* History Section (Served Orders) */}
            <div>
                <h2 style={{ marginBottom: '15px' }}>Order History (Served)</h2>
                {servedOrders.length === 0 ? (
                    <p style={{color: '#aaa'}}>No served orders yet.</p>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        {paginatedServed.map(order => (
                             <div key={order.id} style={{ 
                                backgroundColor: 'var(--bg-sidebar)', 
                                padding: '15px', 
                                borderRadius: '10px',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                opacity: 0.7 // Slightly dimmed to indicate history
                            }}>
                                <div>
                                    <span style={{fontWeight: 'bold', marginRight: '15px'}}>#{order.id}</span>
                                    <span style={{color: '#aaa', fontSize: '0.9rem'}}>{new Date(order.created_at).toLocaleString()}</span>
                                    <div style={{fontSize: '0.9rem', marginTop: '5px'}}>
                                         {order.items && order.items.map(i => `${i.qty}x ${i.name}`).join(', ')}
                                    </div>
                                </div>
                                <div style={{textAlign: 'right'}}>
                                    <span style={{color: '#9e9e9e', fontWeight: 'bold'}}>{order.status}</span>
                                    <div style={{fontSize: '0.9rem'}}>User: {order.user_name}</div>
                                </div>
                            </div>
                        ))}
                        
                        {/* Pagination Controls */}
                        {totalHistoryPages > 1 && (
                            <div style={{display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '20px', alignItems: 'center'}}>
                                <button 
                                    onClick={() => setHistoryPage(prev => Math.max(prev - 1, 1))} 
                                    disabled={historyPage === 1}
                                    style={{padding: '5px 10px', background: 'var(--bg-sidebar)', color: 'white', border: 'none', borderRadius: '4px', opacity: historyPage === 1 ? 0.5 : 1, cursor: historyPage === 1 ? 'not-allowed' : 'pointer'}}
                                >Prev</button>
                                <span style={{fontSize: '0.9rem'}}>Page {historyPage} of {totalHistoryPages}</span>
                                <button 
                                    onClick={() => setHistoryPage(prev => Math.min(prev + 1, totalHistoryPages))} 
                                    disabled={historyPage === totalHistoryPages}
                                    style={{padding: '5px 10px', background: 'var(--bg-sidebar)', color: 'white', border: 'none', borderRadius: '4px', opacity: historyPage === totalHistoryPages ? 0.5 : 1, cursor: historyPage === totalHistoryPages ? 'not-allowed' : 'pointer'}}
                                >Next</button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

const btnStyle = (color) => ({
    flex: 1,
    padding: '10px',
    backgroundColor: color,
    border: 'none',
    borderRadius: '5px',
    color: 'white',
    cursor: 'pointer',
    fontWeight: 'bold'
});

export default ChefDashboard;
