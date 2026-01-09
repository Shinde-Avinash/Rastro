import { useCart } from '../context/CartContext';
import { useNotification } from '../context/NotificationContext';

const Orders = () => {
  const { cartItems, removeFromCart, clearCart } = useCart();
  const { showNotification } = useNotification();

  const total = cartItems.reduce((acc, item) => {
      const price = parseFloat(item.price.replace(/[^\d.]/g, '')); // Remove currency symbols
      return acc + (price * item.qty);
  }, 0);

  const handlePlaceOrder = () => {
      showNotification('Order placed successfully!', 'success');
      clearCart();
  };

  if (cartItems.length === 0) {
      return <div style={{textAlign: 'center', marginTop: '50px', color: 'var(--text-secondary)'}}>Your cart is empty.</div>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>Your Orders</h2>
      <div style={{ backgroundColor: 'var(--bg-sidebar)', borderRadius: '15px', padding: '20px', marginTop: '20px' }}>
          {cartItems.map(item => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)', padding: '15px 0' }}>
                  <div style={{display: 'flex', gap: '15px', alignItems: 'center'}}>
                      <img src={item.image_url} style={{width: '60px', height: '60px', borderRadius: '10px', objectFit: 'cover'}} />
                      <div>
                          <h4>{item.name}</h4>
                          <span style={{color: 'var(--text-secondary)'}}>{item.price} x {item.qty}</span>
                      </div>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} style={{color: '#ff4444', background: 'none', border: 'none', cursor: 'pointer'}}>Remove</button>
              </div>
          ))}
          
          <div style={{ marginTop: '20px', textAlign: 'right', fontSize: '1.2rem', fontWeight: 'bold' }}>
              Total: {total.toFixed(2)} BDT
          </div>
          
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
                cursor: 'pointer' 
            }}
          >
              Place Order
          </button>
      </div>
    </div>
  );
};

export default Orders;
