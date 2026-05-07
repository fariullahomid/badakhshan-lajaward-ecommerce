import { useState, useEffect } from 'react';

const API = '/api';
const CATEGORIES = ['women', 'men', 'sets', 'tasbih'];

function AdminDashboard() {
  const [loggedIn, setLoggedIn] = useState(() => !!localStorage.getItem('adminToken'));
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    nameFa: '', nameEn: '', category: 'women', price: '', oldPrice: '',
    rating: 5, badgeFa: '', badgeEn: '', descFa: '', descEn: '', inStock: true
  });

  const token = localStorage.getItem('adminToken');

  const headers = () => ({
    'Content-Type': 'application/json',
    'x-admin-password': token || ''
  });

  async function fetchProducts() {
    setLoading(true);
    try {
      const res = await fetch(`${API}/admin/products`, { headers: headers() });
      if (res.status === 401) { setLoggedIn(false); localStorage.removeItem('adminToken'); return; }
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      setMessage('Failed to load products');
    } finally { setLoading(false); }
  }

  useEffect(() => { if (loggedIn) fetchProducts(); }, [loggedIn]);

  async function handleLogin(e) {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await fetch(`${API}/admin/login`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      const data = await res.json();
      if (data.success) {
        localStorage.setItem('adminToken', data.token);
        setLoggedIn(true);
      } else {
        setLoginError(data.message || 'Invalid password');
      }
    } catch { setLoginError('Network error'); }
  }

  function startEdit(p) {
    setEditing(p);
    setForm({
      nameFa: p.nameFa, nameEn: p.nameEn, category: p.category,
      price: p.price, oldPrice: p.oldPrice || '', rating: p.rating,
      badgeFa: p.badgeFa || '', badgeEn: p.badgeEn || '',
      descFa: p.descFa, descEn: p.descEn, inStock: p.inStock !== false
    });
  }

  function resetForm() {
    setEditing(null);
    setForm({ nameFa: '', nameEn: '', category: 'women', price: '', oldPrice: '', rating: 5, badgeFa: '', badgeEn: '', descFa: '', descEn: '', inStock: true });
  }

  async function handleSubmit(e) {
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
      const url = editing ? `${API}/admin/products/${editing._id}` : `${API}/admin/products`;
      const method = editing ? 'PUT' : 'POST';
      const res = await fetch(url, { method, headers: headers(), body: JSON.stringify(payload) });
      if (res.status === 401) { setLoggedIn(false); localStorage.removeItem('adminToken'); return; }
      if (!res.ok) throw new Error(await res.text());
      setMessage(editing ? 'Product updated' : 'Product created');
      resetForm();
      fetchProducts();
      setTimeout(() => setMessage(''), 3000);
    } catch (err) { setMessage('Error: ' + err.message); }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this product?')) return;
    try {
      const res = await fetch(`${API}/admin/products/${id}`, { method: 'DELETE', headers: headers() });
      if (res.status === 401) { setLoggedIn(false); localStorage.removeItem('adminToken'); return; }
      setMessage('Product deleted');
      fetchProducts();
      setTimeout(() => setMessage(''), 3000);
    } catch (err) { setMessage('Delete failed'); }
  }

  if (!loggedIn) {
    return (
      <div style={{ minHeight: '100vh', background: '#08121F', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#F4EDD8', fontFamily: 'Cinzel, serif' }}>
        <form onSubmit={handleLogin} style={{ width: '360px', padding: '40px', border: '1px solid rgba(200,151,46,0.25)', background: 'rgba(10,20,35,0.9)' }}>
          <h2 style={{ fontSize: '20px', letterSpacing: '4px', color: '#C8972E', marginBottom: '30px', textAlign: 'center' }}>ADMIN LOGIN</h2>
          {loginError && <p style={{ color: '#e05', fontSize: '12px', marginBottom: '15px', textAlign: 'center' }}>{loginError}</p>}
          <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)}
            style={{ width: '100%', padding: '14px', background: 'rgba(26,58,107,0.15)', border: '1px solid rgba(200,151,46,0.25)', color: '#F4EDD8', fontFamily: 'Cinzel, serif', fontSize: '12px', letterSpacing: '2px', marginBottom: '20px', outline: 'none' }} />
          <button type="submit" style={{ width: '100%', padding: '14px', background: '#C8972E', border: 'none', color: '#08121F', fontFamily: 'Cinzel, serif', fontSize: '11px', letterSpacing: '3px', cursor: 'pointer', fontWeight: '700' }}>ENTER</button>
          <a href="/" style={{ display: 'block', textAlign: 'center', marginTop: '20px', color: '#8B9AB5', fontSize: '11px', textDecoration: 'none' }}>← Back to Store</a>
        </form>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#08121F', color: '#F4EDD8', fontFamily: "'Vazirmatn', 'Cormorant Garamond', serif", padding: '40px 60px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', borderBottom: '1px solid rgba(200,151,46,0.25)', paddingBottom: '20px' }}>
        <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: '18px', letterSpacing: '4px', color: '#C8972E' }}>ADMIN DASHBOARD</h1>
        <div style={{ display: 'flex', gap: '15px' }}>
          <a href="/" style={{ color: '#8B9AB5', textDecoration: 'none', fontSize: '12px', fontFamily: 'Cinzel, serif', letterSpacing: '2px' }}>← STORE</a>
          <button onClick={() => { localStorage.removeItem('adminToken'); setLoggedIn(false); }}
            style={{ background: 'none', border: '1px solid rgba(200,151,46,0.25)', color: '#C8972E', padding: '8px 16px', fontFamily: 'Cinzel, serif', fontSize: '10px', letterSpacing: '2px', cursor: 'pointer' }}>LOGOUT</button>
        </div>
      </div>

      {message && <div style={{ padding: '12px 20px', border: '1px solid rgba(200,151,46,0.4)', color: '#C8972E', fontSize: '12px', marginBottom: '30px', fontFamily: 'Cinzel, serif', letterSpacing: '2px' }}>{message}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '40px' }}>
        <div>
          <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '13px', letterSpacing: '3px', color: '#C8972E', marginBottom: '20px' }}>{editing ? 'EDIT PRODUCT' : 'ADD PRODUCT'}</h3>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <input placeholder="Name (Fa)" value={form.nameFa} onChange={e => setForm({ ...form, nameFa: e.target.value })} required
              style={inputStyle} />
            <input placeholder="Name (En)" value={form.nameEn} onChange={e => setForm({ ...form, nameEn: e.target.value })} required
              style={inputStyle} />
            <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} style={inputStyle}>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <input type="number" placeholder="Price ($)" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required style={inputStyle} />
            <input type="number" placeholder="Old Price (optional)" value={form.oldPrice} onChange={e => setForm({ ...form, oldPrice: e.target.value })} style={inputStyle} />
            <input type="number" min="1" max="5" placeholder="Rating" value={form.rating} onChange={e => setForm({ ...form, rating: e.target.value })} style={inputStyle} />
            <input placeholder="Badge (Fa)" value={form.badgeFa} onChange={e => setForm({ ...form, badgeFa: e.target.value })} style={inputStyle} />
            <input placeholder="Badge (En)" value={form.badgeEn} onChange={e => setForm({ ...form, badgeEn: e.target.value })} style={inputStyle} />
            <textarea placeholder="Description (Fa)" value={form.descFa} onChange={e => setForm({ ...form, descFa: e.target.value })} required rows="3" style={{ ...inputStyle, resize: 'vertical' }} />
            <textarea placeholder="Description (En)" value={form.descEn} onChange={e => setForm({ ...form, descEn: e.target.value })} required rows="3" style={{ ...inputStyle, resize: 'vertical' }} />
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#8B9AB5' }}>
              <input type="checkbox" checked={form.inStock} onChange={e => setForm({ ...form, inStock: e.target.checked })} /> In Stock
            </label>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" style={{ flex: 1, padding: '12px', background: '#C8972E', border: 'none', color: '#08121F', fontFamily: 'Cinzel, serif', fontSize: '10px', letterSpacing: '3px', cursor: 'pointer', fontWeight: '700' }}>{editing ? 'UPDATE' : 'CREATE'}</button>
              {editing && <button type="button" onClick={resetForm} style={{ padding: '12px', background: 'none', border: '1px solid rgba(200,151,46,0.25)', color: '#C8972E', fontFamily: 'Cinzel, serif', fontSize: '10px', letterSpacing: '3px', cursor: 'pointer' }}>CANCEL</button>}
            </div>
          </form>
        </div>

        <div>
          <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '13px', letterSpacing: '3px', color: '#C8972E', marginBottom: '20px' }}>PRODUCTS ({products.length})</h3>
          {loading ? <p style={{ color: '#8B9AB5' }}>Loading...</p> : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {products.map(p => (
                <div key={p._id} style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', alignItems: 'center', gap: '15px', padding: '15px', border: '1px solid rgba(26,58,107,0.3)', background: 'rgba(10,20,35,0.5)' }}>
                  <div>
                    <div style={{ fontSize: '14px', color: '#F4EDD8', marginBottom: '4px' }}>{p.nameEn}</div>
                    <div style={{ fontSize: '12px', color: '#8B9AB5' }}>{p.nameFa} · ${p.price} · {p.category}</div>
                  </div>
                  <button onClick={() => startEdit(p)} style={{ background: 'none', border: '1px solid rgba(200,151,46,0.25)', color: '#C8972E', padding: '6px 14px', fontSize: '10px', fontFamily: 'Cinzel, serif', letterSpacing: '2px', cursor: 'pointer' }}>EDIT</button>
                  <button onClick={() => handleDelete(p._id)} style={{ background: 'none', border: '1px solid rgba(224,0,0,0.3)', color: '#e05', padding: '6px 14px', fontSize: '10px', fontFamily: 'Cinzel, serif', letterSpacing: '2px', cursor: 'pointer' }}>DELETE</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: '100%', padding: '10px 12px', background: 'rgba(26,58,107,0.15)',
  border: '1px solid rgba(200,151,46,0.2)', color: '#F4EDD8',
  fontFamily: "'Vazirmatn', sans-serif", fontSize: '13px', outline: 'none'
};

export default AdminDashboard;
