import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useNotification } from '../context/NotificationContext';
import { FaTrash } from 'react-icons/fa';

const Orders = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart } = useCart();
  const { showNotification } = useNotification();

  const total = cartItems.reduce((acc, item) => {
      const price = parseFloat(item.price.replace(/[^\d.]/g, '')); // Remove currency symbols
      return acc + (price * item.qty);
  }, 0);

  /* Payment Logic */
  const [paymentMethod, setPaymentMethod] = useState('Cash'); // Default
  const [cashGiven, setCashGiven] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  const handlePlaceOrder = async () => {
      if (!user) {
          showNotification('Please login to place an order', 'error');
          navigate('/login');
          return;
      }

      // Cash Validation
      if (paymentMethod === 'Cash') {
          if (!cashGiven) {
              showNotification('Please enter the cash amount received.', 'error');
              return;
          }
          if (parseFloat(cashGiven) !== parseFloat(total.toFixed(2))) {
              showNotification(`Amount mismatch! Total: ${total.toFixed(2)}, Given: ${cashGiven}`, 'error');
              return;
          }
      }
      
      try {
          await axios.post('http://localhost:5000/api/orders', {
              user_name: user.name,
              total_amount: total,
              payment_method: paymentMethod,
              items: cartItems
          });
          showNotification(`Order placed successfully via ${paymentMethod}!`, 'success');
          clearCart();
          setCashGiven(''); // Reset cash input
          // navigate('/dashboard'); // Optional: redirect home
      } catch (error) {
          console.error("Order failed:", error);
          showNotification("Failed to place order", 'error');
      }
  };

  /* Order History Logic */
  const [orders, setOrders] = useState([]);
  const [page, setPage] = useState(1);
  const ITEMS_PER_PAGE = 5;

  useEffect(() => {
    if (user) {
        const fetchOrders = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/orders?user_name=${user.name}`);
                setOrders(res.data);
            } catch (err) { console.error(err); }
        };
        fetchOrders();
        const interval = setInterval(fetchOrders, 5000); // Poll for status updates
        return () => clearInterval(interval);
    }
  }, [user]);

  const getStatusColor = (status) => {
      switch(status) {
          case 'Pending': return '#ffc107'; 
          case 'Preparing': return '#2196f3'; 
          case 'Completed': return '#4caf50'; 
          case 'Served': return '#9e9e9e'; 
          default: return 'white';
      }
  };

  const paginatedOrders = orders.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);
  const totalPages = Math.ceil(orders.length / ITEMS_PER_PAGE);

  if (cartItems.length === 0 && orders.length === 0) {
      return <div style={{textAlign: 'center', marginTop: '50px', color: 'var(--text-secondary)'}}>Your cart and order history are empty.</div>;
  }

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
      
      {/* 1. Cart Section (Top) */}
      {cartItems.length > 0 ? (
          <div style={{ marginBottom: '40px' }}>
            <h2>Current Cart</h2>
            <div style={{ backgroundColor: 'var(--bg-sidebar)', borderRadius: '15px', padding: '20px', marginTop: '20px' }}>
                {cartItems.map(item => (
                    <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)', padding: '15px 0' }}>
                        <div style={{display: 'flex', gap: '15px', alignItems: 'center'}}>
                            <img src={item.image_url} style={{width: '60px', height: '60px', borderRadius: '10px', objectFit: 'cover'}} />
                            <div>
                                <h4>{item.name}</h4>
                                <span style={{color: 'var(--text-secondary)'}}>₹ {item.price} each</span>
                            </div>
                        </div>
                        <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
                            <div style={{display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '8px', padding: '5px'}}>
                              <button onClick={() => updateQuantity(item.id, -1)} style={{background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontWeight: 'bold'}}>-</button>
                              <span>{item.qty}</span>
                              <button onClick={() => updateQuantity(item.id, 1)} style={{background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontWeight: 'bold'}}>+</button>
                            </div>
                            <button onClick={() => removeFromCart(item.id)} style={{color: '#ff4444', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem'}}><FaTrash /></button>
                        </div>
                    </div>
                ))}
                
                <div style={{ marginTop: '20px', textAlign: 'right', fontSize: '1.2rem', fontWeight: 'bold' }}>
                    Total: ₹ {total.toFixed(2)}
                </div>
                
                {/* Payment Method Selection */}
                <div style={{ marginTop: '20px' }}>
                    <h3>Select Payment Method</h3>
                    <div style={{ display: 'flex', gap: '20px', marginTop: '10px', flexWrap: 'wrap' }}>
                        {['Cash', 'UPI', 'QR Code'].map(method => (
                            <label key={method} style={{ 
                                display: 'flex', 
                                alignItems: 'center', 
                                gap: '10px', 
                                cursor: 'pointer',
                                background: paymentMethod === method ? 'rgba(255, 193, 7, 0.2)' : 'rgba(255,255,255,0.05)',
                                padding: '10px 20px',
                                borderRadius: '10px',
                                border: paymentMethod === method ? '1px solid #ffc107' : '1px solid transparent'
                            }}>
                                <input 
                                    type="radio" 
                                    name="payment" 
                                    value={method} 
                                    checked={paymentMethod === method}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                />
                                {method}
                            </label>
                        ))}
                    </div>

                    {/* Dynamic Payment UI */}
                    <div style={{ marginTop: '20px', background: 'rgba(0,0,0,0.2)', padding: '20px', borderRadius: '10px' }}>
                        {paymentMethod === 'Cash' && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                <label>Enter Cash Received (₹)</label>
                                <input 
                                    type="number" 
                                    placeholder="Amount" 
                                    value={cashGiven}
                                    onChange={(e) => setCashGiven(e.target.value)}
                                    style={{ padding: '10px', borderRadius: '5px', border: '1px solid #555', background: '#333', color: 'white' }}
                                />
                                <p style={{ fontSize: '0.9rem', color: '#ccc' }}>Please collect uniform cash payment before proceeding.</p>
                            </div>
                        )}

                        {paymentMethod === 'UPI' && (
                            <div style={{ textAlign: 'center' }}>
                                <p style={{ marginBottom: '10px', fontSize: '1.1rem' }}>Pay to UPI ID:</p>
                                <div style={{ background: 'white', color: 'black', padding: '10px', borderRadius: '5px', fontWeight: 'bold', display: 'inline-block' }}>
                                    rastro@bank
                                </div>
                                <p style={{ marginTop: '10px', fontSize: '0.9rem', color: '#ccc' }}>Click "Submit Payment & Order" after transaction.</p>
                            </div>
                        )}

                        {paymentMethod === 'QR Code' && (
                            <div style={{ textAlign: 'center' }}>
                                <p style={{ marginBottom: '10px' }}>Scan to Pay:</p>
                                <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=rastro@bank&pn=Rastro&am=100" alt="Payment QR" style={{ borderRadius: '10px' }} />
                                <p style={{ marginTop: '10px', fontSize: '0.9rem', color: '#ccc' }}>Scan via GPay, PhonePe, or Paytm.</p>
                            </div>
                        )}

                        <button 
                            onClick={handlePlaceOrder}
                            style={{ 
                                width: '100%', 
                                marginTop: '20px', 
                                padding: '15px', 
                                backgroundColor: 'var(--primary-color, #ffc107)', 
                                color: 'black', 
                                border: 'none', 
                                borderRadius: '10px', 
                                fontWeight: 'bold', 
                                cursor: 'pointer',
                                fontSize: '1.1rem'
                            }}
                        >
                            Submit Payment & Place Order (₹ {total.toFixed(2)})
                        </button>
                    </div>
                </div>
            </div>
          </div>
      ) : (
        <div style={{textAlign: 'center', margin: '0 0 40px 0', padding: '20px', background: 'var(--bg-sidebar)', borderRadius: '10px'}}>
            <h3 style={{fontSize: '1.2rem'}}>Your cart is empty</h3>
            <p style={{color: 'var(--text-secondary)', fontSize: '0.9rem'}}>Go to the Dashboard to add some delicious food!</p>
            <button onClick={() => navigate('/')} style={{marginTop: '10px', padding: '8px 15px', backgroundColor: 'var(--primary-color)', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.9rem'}}>Browse Menu</button>
        </div>
      )}

      {/* 2. Active Orders Section (Bottom) */}
      {orders.length > 0 && (
          <div>
              <h2 style={{ marginBottom: '15px', fontSize: '1.5rem' }}>Your Active Orders ({orders.length})</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {paginatedOrders.map(order => (
                      <div key={order.id} style={{ 
                          backgroundColor: 'var(--bg-sidebar)', 
                          padding: '15px', 
                          borderRadius: '10px',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          borderLeft: `4px solid ${getStatusColor(order.status)}`
                      }}>
                          <div>
                              <div style={{ marginBottom: '5px', fontWeight: 'bold', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                  Order #{order.id} 
                                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 'normal' }}>
                                      {new Date(order.created_at).toLocaleDateString()}
                                  </span>
                              </div>
                              <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                                  {order.items && order.items.map(i => `${i.qty}x ${i.name}`).join(', ')}
                              </div>
                          </div>
                          <div style={{ textAlign: 'right' }}>
                              <div style={{ 
                                  color: getStatusColor(order.status), 
                                  fontWeight: 'bold', 
                                  fontSize: '0.9rem',
                                  marginBottom: '2px'
                              }}>
                                  {order.status}
                              </div>
                              <div style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>₹ {order.total_amount}</div>
                          </div>
                      </div>
                  ))}
              </div>

               {/* Pagination Controls */}
               {totalPages > 1 && (
                    <div style={{display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '20px', alignItems: 'center'}}>
                        <button 
                            onClick={() => setPage(prev => Math.max(prev - 1, 1))} 
                            disabled={page === 1}
                            style={{padding: '5px 10px', background: 'var(--bg-sidebar)', color: 'white', border: 'none', borderRadius: '4px', opacity: page === 1 ? 0.5 : 1, cursor: page === 1 ? 'not-allowed' : 'pointer'}}
                        >Prev</button>
                        <span style={{fontSize: '0.9rem'}}>Page {page} of {totalPages}</span>
                        <button 
                            onClick={() => setPage(prev => Math.min(prev + 1, totalPages))} 
                            disabled={page === totalPages}
                            style={{padding: '5px 10px', background: 'var(--bg-sidebar)', color: 'white', border: 'none', borderRadius: '4px', opacity: page === totalPages ? 0.5 : 1, cursor: page === totalPages ? 'not-allowed' : 'pointer'}}
                        >Next</button>
                    </div>
                )}
          </div>
      )}
    </div>
  );
};

export default Orders;
