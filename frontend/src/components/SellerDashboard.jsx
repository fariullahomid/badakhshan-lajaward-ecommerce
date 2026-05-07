import { useState, useEffect } from 'react';
import axios from 'axios';
import './SellerDashboard.css';

function SellerDashboard({ onLogout }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    nameFa: '',
    nameEn: '',
    category: 'women',
    price: '',
    oldPrice: '',
    rating: 5,
    badgeFa: '',
    badgeEn: '',
    descFa: '',
    descEn: '',
    imageUrl: '',
    inStock: true
  });

  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  // Fetch products
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/products', { headers });
      setProducts(response.data);
    } catch (err) {
      setMessage('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const startEdit = (product) => {
    setEditing(product);
    setForm({
      nameFa: product.nameFa,
      nameEn: product.nameEn,
      category: product.category,
      price: product.price,
      oldPrice: product.oldPrice || '',
      rating: product.rating,
      badgeFa: product.badgeFa || '',
      badgeEn: product.badgeEn || '',
      descFa: product.descFa,
      descEn: product.descEn,
      imageUrl: product.imageUrl || '',
      inStock: product.inStock !== false
    });
  };

  const resetForm = () => {
    setEditing(null);
    setForm({
      nameFa: '',
      nameEn: '',
      category: 'women',
      price: '',
      oldPrice: '',
      rating: 5,
      badgeFa: '',
      badgeEn: '',
      descFa: '',
      descEn: '',
      imageUrl: '',
      inStock: true
    });
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const payload = {
      ...form,
      price: Number(form.price),
      oldPrice: form.oldPrice ? Number(form.oldPrice) : null,
      rating: Number(form.rating),
      badgeFa: form.badgeFa || null,
      badgeEn: form.badgeEn || null,
    };

    try {
      setLoading(true);
      let response;
      
      if (editing) {
        response = await axios.put(`/api/products/${editing._id}`, payload, { headers });
      } else {
        response = await axios.post('/api/products', payload, { headers });
      }

      if (response.data.success) {
        setMessage(editing ? 'Product updated successfully!' : 'Product created successfully!');
        resetForm();
        fetchProducts();
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (err) {
      setMessage('Error: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      setLoading(true);
      const response = await axios.delete(`/api/products/${id}`, { headers });
      
      if (response.data.success) {
        setMessage('Product deleted successfully!');
        fetchProducts();
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (err) {
      setMessage('Error: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const CATEGORIES = ['women', 'men', 'sets', 'tasbih'];

  return (
    <div className="seller-dashboard">
      <header className="seller-header">
        <div className="header-content">
          <h1>Seller Dashboard - Product Management</h1>
          <button className="logout-button" onClick={onLogout}>Logout</button>
        </div>
      </header>

      <main className="seller-main">
        {message && (
          <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
            {message}
          </div>
        )}

        <div className="seller-content">
          {/* Form Section */}
          <section className="form-section">
            <h2>{editing ? 'Edit Product' : 'Add New Product'}</h2>
            <form onSubmit={handleSubmit} className="product-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Product Name (Persian) *</label>
                  <input
                    type="text"
                    name="nameFa"
                    value={form.nameFa}
                    onChange={handleChange}
                    placeholder="نام محصول"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Product Name (English) *</label>
                  <input
                    type="text"
                    name="nameEn"
                    value={form.nameEn}
                    onChange={handleChange}
                    placeholder="Product name"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Category *</label>
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    required
                  >
                    {CATEGORIES.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Price ($) *</label>
                  <input
                    type="number"
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Old Price ($)</label>
                  <input
                    type="number"
                    name="oldPrice"
                    value={form.oldPrice}
                    onChange={handleChange}
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Rating</label>
                  <select
                    name="rating"
                    value={form.rating}
                    onChange={handleChange}
                  >
                    {[1, 2, 3, 4, 5].map(r => (
                      <option key={r} value={r}>{r} ⭐</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Badge (Persian)</label>
                  <input
                    type="text"
                    name="badgeFa"
                    value={form.badgeFa}
                    onChange={handleChange}
                    placeholder="مثال: پرفروش"
                  />
                </div>
                <div className="form-group">
                  <label>Badge (English)</label>
                  <input
                    type="text"
                    name="badgeEn"
                    value={form.badgeEn}
                    onChange={handleChange}
                    placeholder="e.g., BESTSELLER"
                  />
                </div>
              </div>

              <div className="form-group full-width">
                <label>Description (Persian) *</label>
                <textarea
                  name="descFa"
                  value={form.descFa}
                  onChange={handleChange}
                  placeholder="توضیحات محصول..."
                  rows="3"
                  required
                />
              </div>

              <div className="form-group full-width">
                <label>Description (English) *</label>
                <textarea
                  name="descEn"
                  value={form.descEn}
                  onChange={handleChange}
                  placeholder="Product description..."
                  rows="3"
                  required
                />
              </div>

              <div className="form-group full-width">
                <label>Image URL</label>
                <input
                  type="url"
                  name="imageUrl"
                  value={form.imageUrl}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div className="form-group checkbox">
                <label>
                  <input
                    type="checkbox"
                    name="inStock"
                    checked={form.inStock}
                    onChange={handleChange}
                  />
                  In Stock
                </label>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? 'Processing...' : (editing ? 'Update Product' : 'Add Product')}
                </button>
                {editing && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={resetForm}
                    disabled={loading}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </section>

          {/* Products List Section */}
          <section className="products-section">
            <h2>Your Products ({products.length})</h2>
            
            {loading && !message ? (
              <p>Loading products...</p>
            ) : products.length === 0 ? (
              <p className="no-products">No products yet. Add your first product!</p>
            ) : (
              <div className="products-table-wrapper">
                <table className="products-table">
                  <thead>
                    <tr>
                      <th>Persian Name</th>
                      <th>English Name</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Old Price</th>
                      <th>Rating</th>
                      <th>Stock</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(product => (
                      <tr key={product._id}>
                        <td>{product.nameFa}</td>
                        <td>{product.nameEn}</td>
                        <td>
                          <span className="category-badge">{product.category}</span>
                        </td>
                        <td className="price">${product.price}</td>
                        <td>{product.oldPrice ? `$${product.oldPrice}` : '-'}</td>
                        <td>
                          <span className="rating">
                            {product.rating} <span className="star">⭐</span>
                          </span>
                        </td>
                        <td>
                          <span className={`stock-badge ${product.inStock ? 'in-stock' : 'out-stock'}`}>
                            {product.inStock ? 'In Stock' : 'Out'}
                          </span>
                        </td>
                        <td className="actions">
                          <button
                            className="btn-edit"
                            onClick={() => startEdit(product)}
                            title="Edit"
                          >
                            ✏️
                          </button>
                          <button
                            className="btn-delete"
                            onClick={() => handleDelete(product._id)}
                            title="Delete"
                          >
                            🗑️
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export default SellerDashboard;
