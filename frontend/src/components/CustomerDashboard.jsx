import { useState, useEffect } from 'react';
import axios from 'axios';
import './CustomerDashboard.css';

function CustomerDashboard({ user, onLogout }) {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('shop'); // 'shop', 'cart', 'orders', 'profile'
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [profileData, setProfileData] = useState({
    fullName: user?.fullName || '',
    phone: '',
    address: ''
  });
  const [orderForm, setOrderForm] = useState({
    shippingAddress: '',
    shippingPhone: '',
    notes: ''
  });
  const token = localStorage.getItem('token');

  const headers = { Authorization: `Bearer ${token}` };

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('/api/products');
        setProducts(response.data);
      } catch (err) {
        console.error('Failed to load products:', err);
      }
    };
    fetchProducts();
  }, []);

  // Fetch user orders
  useEffect(() => {
    if (activeTab === 'orders') {
      const fetchOrders = async () => {
        try {
          setLoading(true);
          const response = await axios.get('/api/orders', { headers });
          setOrders(response.data);
        } catch (err) {
          setMessage('Failed to load orders');
        } finally {
          setLoading(false);
        }
      };
      fetchOrders();
    }
  }, [activeTab, token]);

  // Fetch user profile
  useEffect(() => {
    if (activeTab === 'profile') {
      const fetchProfile = async () => {
        try {
          const response = await axios.get('/api/auth/profile', { headers });
          setProfileData({
            fullName: response.data.user.fullName,
            phone: response.data.user.phone || '',
            address: response.data.user.address || ''
          });
        } catch (err) {
          console.error('Failed to load profile:', err);
        }
      };
      fetchProfile();
    }
  }, [activeTab, token]);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item._id === product._id);
      if (existing) {
        return prev.map(item =>
          item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setMessage('Added to cart!');
    setTimeout(() => setMessage(''), 2000);
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item._id !== productId));
  };

  const updateCartQuantity = (productId, delta) => {
    setCart(prev => prev.map(item => {
      if (item._id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const getTotalPrice = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!orderForm.shippingAddress || !orderForm.shippingPhone) {
      setMessage('Please fill in all required fields');
      return;
    }

    try {
      setLoading(true);
      const orderData = {
        items: cart.map(item => ({
          productId: item._id,
          quantity: item.quantity
        })),
        ...orderForm
      };

      const response = await axios.post('/api/orders', orderData, { headers });
      if (response.data.success) {
        setMessage('Order placed successfully!');
        setCart([]);
        setOrderForm({ shippingAddress: '', shippingPhone: '', notes: '' });
        setTimeout(() => setActiveTab('orders'), 1000);
      }
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await axios.put('/api/auth/profile', profileData, { headers });
      if (response.data.success) {
        setMessage('Profile updated successfully!');
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadgeColor = (status) => {
    const colors = {
      pending: '#ff9800',
      confirmed: '#2196f3',
      shipped: '#1976d2',
      delivered: '#4caf50',
      cancelled: '#f44336'
    };
    return colors[status] || '#999';
  };

  return (
    <div className="customer-dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Badakhshan Lajaward</h1>
          <nav className="dashboard-nav">
            <button
              className={`nav-button ${activeTab === 'shop' ? 'active' : ''}`}
              onClick={() => setActiveTab('shop')}
            >
              Shop
            </button>
            <button
              className={`nav-button ${activeTab === 'cart' ? 'active' : ''}`}
              onClick={() => setActiveTab('cart')}
            >
              Cart ({cart.length})
            </button>
            <button
              className={`nav-button ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              Orders
            </button>
            <button
              className={`nav-button ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              Profile
            </button>
            <button className="nav-button logout-button" onClick={onLogout}>
              Logout
            </button>
          </nav>
        </div>
        <div className="user-info">
          Welcome, {user?.fullName}!
        </div>
      </header>

      <main className="dashboard-main">
        {message && <div className="message">{message}</div>}

        {/* Shop Tab */}
        {activeTab === 'shop' && (
          <div className="shop-tab">
            <h2>Our Products</h2>
            <div className="products-grid">
              {products.map(product => (
                <div key={product._id} className="product-card">
                  <div className="product-image">
                    {product.imageUrl ? (
                      <img src={product.imageUrl} alt={product.nameEn} />
                    ) : (
                      <div className="no-image">No Image</div>
                    )}
                  </div>
                  <div className="product-info">
                    <h3>{product.nameFa}</h3>
                    <p className="product-en">{product.nameEn}</p>
                    <div className="product-price">
                      <span className="price">${product.price}</span>
                      {product.oldPrice && (
                        <span className="old-price">${product.oldPrice}</span>
                      )}
                    </div>
                    <p className="product-desc">{product.descFa.substring(0, 60)}...</p>
                    {product.badgeFa && (
                      <span className="badge">{product.badgeFa}</span>
                    )}
                    <button
                      className="add-to-cart-button"
                      onClick={() => addToCart(product)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Cart Tab */}
        {activeTab === 'cart' && (
          <div className="cart-tab">
            <h2>Shopping Cart</h2>
            {cart.length === 0 ? (
              <p className="empty-message">Your cart is empty</p>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map(item => (
                    <div key={item._id} className="cart-item">
                      <div className="item-info">
                        <h3>{item.nameFa}</h3>
                        <p>${item.price}</p>
                      </div>
                      <div className="item-quantity">
                        <button onClick={() => updateCartQuantity(item._id, -1)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateCartQuantity(item._id, 1)}>+</button>
                      </div>
                      <div className="item-total">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                      <button
                        className="remove-button"
                        onClick={() => removeFromCart(item._id)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <h3>Order Summary</h3>
                  <div className="summary-row">
                    <span>Subtotal:</span>
                    <span>${getTotalPrice()}</span>
                  </div>
                  <div className="summary-row">
                    <span>Shipping:</span>
                    <span>Free</span>
                  </div>
                  <div className="summary-total">
                    <span>Total:</span>
                    <span>${getTotalPrice()}</span>
                  </div>
                </div>

                <form className="checkout-form" onSubmit={handlePlaceOrder}>
                  <h3>Shipping Information</h3>
                  <div className="form-group">
                    <label>Address *</label>
                    <input
                      type="text"
                      value={orderForm.shippingAddress}
                      onChange={(e) =>
                        setOrderForm(prev => ({ ...prev, shippingAddress: e.target.value }))
                      }
                      placeholder="Your shipping address"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone Number *</label>
                    <input
                      type="tel"
                      value={orderForm.shippingPhone}
                      onChange={(e) =>
                        setOrderForm(prev => ({ ...prev, shippingPhone: e.target.value }))
                      }
                      placeholder="Your phone number"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Order Notes</label>
                    <textarea
                      value={orderForm.notes}
                      onChange={(e) =>
                        setOrderForm(prev => ({ ...prev, notes: e.target.value }))
                      }
                      placeholder="Any special instructions..."
                      rows="3"
                    />
                  </div>
                  <button type="submit" className="checkout-button" disabled={loading}>
                    {loading ? 'Processing...' : 'Place Order'}
                  </button>
                </form>
              </>
            )}
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="orders-tab">
            <h2>My Orders</h2>
            {loading ? (
              <p>Loading orders...</p>
            ) : orders.length === 0 ? (
              <p className="empty-message">No orders yet</p>
            ) : (
              <div className="orders-list">
                {orders.map(order => (
                  <div key={order._id} className="order-card">
                    <div className="order-header">
                      <div>
                        <h3>Order #{order._id.substring(0, 8)}</h3>
                        <p>{new Date(order.createdAt).toLocaleDateString()}</p>
                      </div>
                      <div
                        className="order-status"
                        style={{ backgroundColor: getStatusBadgeColor(order.status) }}
                      >
                        {order.status.toUpperCase()}
                      </div>
                    </div>
                    <div className="order-items">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="order-item">
                          <span>{item.productName}</span>
                          <span>Qty: {item.quantity}</span>
                          <span>${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="order-footer">
                      <div className="order-total">
                        Total: ${order.totalPrice.toFixed(2)}
                      </div>
                      <div className="order-shipping">
                        <p><strong>Ship to:</strong> {order.shippingAddress}</p>
                        <p><strong>Phone:</strong> {order.shippingPhone}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="profile-tab">
            <h2>My Profile</h2>
            <form className="profile-form" onSubmit={handleUpdateProfile}>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={profileData.fullName}
                  onChange={(e) =>
                    setProfileData(prev => ({ ...prev, fullName: e.target.value }))
                  }
                />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  value={profileData.phone}
                  onChange={(e) =>
                    setProfileData(prev => ({ ...prev, phone: e.target.value }))
                  }
                />
              </div>
              <div className="form-group">
                <label>Address</label>
                <textarea
                  value={profileData.address}
                  onChange={(e) =>
                    setProfileData(prev => ({ ...prev, address: e.target.value }))
                  }
                  rows="4"
                />
              </div>
              <button type="submit" className="submit-button" disabled={loading}>
                {loading ? 'Updating...' : 'Update Profile'}
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}

export default CustomerDashboard;
