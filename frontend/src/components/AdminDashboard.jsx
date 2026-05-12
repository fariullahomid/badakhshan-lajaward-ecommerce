import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  apiCreateProduct,
  apiDeleteProduct,
  apiFetchOrders,
  apiFetchProducts,
  apiUpdateProduct,
  apiUpdateOrderStatus,
  STORAGE_KEYS,
} from '../api/client';

const CATEGORIES = ['women', 'men', 'sets', 'tasbih'];

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState('');
  const [editing, setEditing] = useState(null);
  const [activeTab, setActiveTab] = useState('products');

  const token = localStorage.getItem(STORAGE_KEYS.TOKEN);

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
    stock: 1,
  });

  const sellerGuardMessage = useMemo(() => {
    if (!user) return 'لطفاً وارد شوید';
    if (user.role !== 'seller') return 'فقط فروشنده مجاز است';
    if (!token) return 'توکن نامعتبر است. لطفاً دوباره وارد شوید.';
    return '';
  }, [token, user]);

  async function loadData() {
    if (!token) return;
    const [p, o] = await Promise.all([apiFetchProducts(), apiFetchOrders(token)]);
    setProducts(Array.isArray(p) ? p : []);
    setOrders(Array.isArray(o) ? o : []);
  }

  useEffect(() => {
    loadData().catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function startEdit(p) {
    setEditing(p);
    setForm({
      nameFa: p.nameFa || '',
      nameEn: p.nameEn || '',
      category: p.category || 'women',
      price: p.price ?? '',
      oldPrice: p.oldPrice ?? '',
      rating: p.rating ?? 5,
      badgeFa: p.badgeFa || '',
      badgeEn: p.badgeEn || '',
      descFa: p.descFa || '',
      descEn: p.descEn || '',
      stock: p.stock ?? 1,
    });
  }

  function resetForm() {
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
      stock: 1,
    });
  }

  function formToPayload() {
    return {
      nameFa: form.nameFa,
      nameEn: form.nameEn,
      category: form.category,
      price: Number(form.price),
      oldPrice: form.oldPrice ? Number(form.oldPrice) : null,
      rating: Number(form.rating),
      badgeFa: form.badgeFa || null,
      badgeEn: form.badgeEn || null,
      descFa: form.descFa,
      descEn: form.descEn,
      stock: Number(form.stock),
    };
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!token) return;

    const payload = formToPayload();

    try {
      if (editing) {
        await apiUpdateProduct(token, editing._id || editing.id, payload);
        setMessage('محصول بروز شد');
      } else {
        await apiCreateProduct(token, payload);
        setMessage('محصول اضافه شد');
      }
      resetForm();
      await loadData();
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage(err?.message || 'خطا');
      setTimeout(() => setMessage(''), 3000);
    }
  }

  async function handleDelete(idOrDoc) {
    if (!window.confirm('حذف شود؟')) return;
    if (!token) return;

    const id = idOrDoc?._id || idOrDoc?.id || idOrDoc;
    try {
      await apiDeleteProduct(token, id);
      setMessage('محصول حذف شد');
      await loadData();
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage(err?.message || 'خطا');
      setTimeout(() => setMessage(''), 3000);
    }
  }

  async function updateOrderStatus(orderIdOrDoc, status) {
    if (!token) return;

    const id = orderIdOrDoc?._id || orderIdOrDoc?.id || orderIdOrDoc;
    try {
      await apiUpdateOrderStatus(token, id, status);
      await loadData();
    } catch {
      // Keep UX minimal; message can be added later if needed.
    }
  }

  if (sellerGuardMessage) {
    return (
      <div
        style={{
          minHeight: '100vh',
          background: '#08121F',
          color: '#F4EDD8',
          padding: '40px 60px',
          fontFamily: "'Vazirmatn', sans-serif",
        }}
      >
        <h2 style={{ color: '#C8972E' }}>پنل فروشندگی</h2>
        <p style={{ color: '#8B9AB5' }}>{sellerGuardMessage}</p>
        <button
          onClick={logout}
          style={{
            background: 'none',
            border: '1px solid rgba(200,151,46,0.25)',
            color: '#C8972E',
            padding: '8px 16px',
            fontFamily: 'Cinzel, serif',
            fontSize: '10px',
            letterSpacing: '2px',
            cursor: 'pointer',
          }}
        >
          خروج
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#08121F',
        color: '#F4EDD8',
        fontFamily: "'Vazirmatn', 'Cormorant Garamond', serif",
        padding: '40px 60px',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '40px',
          borderBottom: '1px solid rgba(200,151,46,0.25)',
          paddingBottom: '20px',
        }}
      >
        <div>
          <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: '18px', letterSpacing: '4px', color: '#C8972E' }}>
            پنل فروشندگی
          </h1>
          <p style={{ fontSize: '12px', color: '#8B9AB5', marginTop: '5px' }}>{user?.name || 'فروشنده'}</p>
        </div>
        <div style={{ display: 'flex', gap: '15px' }}>
          <a
            href="/"
            style={{
              color: '#8B9AB5',
              textDecoration: 'none',
              fontSize: '12px',
              fontFamily: 'Cinzel, serif',
              letterSpacing: '2px',
            }}
          >
            ← فروشگاه
          </a>
          <button
            onClick={logout}
            style={{
              background: 'none',
              border: '1px solid rgba(200,151,46,0.25)',
              color: '#C8972E',
              padding: '8px 16px',
              fontFamily: 'Cinzel, serif',
              fontSize: '10px',
              letterSpacing: '2px',
              cursor: 'pointer',
            }}
          >
            خروج
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
        {['products', 'orders'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '10px 20px',
              background: activeTab === tab ? 'rgba(200,151,46,0.2)' : 'transparent',
              border: '1px solid rgba(200,151,46,0.3)',
              color: activeTab === tab ? '#C8972E' : '#8B9AB5',
              fontFamily: 'Cinzel, serif',
              fontSize: '11px',
              letterSpacing: '2px',
              cursor: 'pointer',
            }}
          >
            {tab === 'products' ? 'محصولات' : 'سفارشات'}
          </button>
        ))}
      </div>

      {message && (
        <div
          style={{
            padding: '12px 20px',
            border: '1px solid rgba(200,151,46,0.4)',
            color: '#C8972E',
            fontSize: '12px',
            marginBottom: '30px',
            fontFamily: 'Cinzel, serif',
            letterSpacing: '2px',
          }}
        >
          {message}
        </div>
      )}

      {activeTab === 'products' && (
        <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '40px' }}>
          <div>
            <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '13px', letterSpacing: '3px', color: '#C8972E', marginBottom: '20px' }}>
              {editing ? 'ویرایش محصول' : 'افزودن محصول'}
            </h3>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <input placeholder="نام فارسی" value={form.nameFa} onChange={(e) => setForm({ ...form, nameFa: e.target.value })} required style={inputStyle} />
              <input placeholder="Name English" value={form.nameEn} onChange={(e) => setForm({ ...form, nameEn: e.target.value })} required style={inputStyle} />

              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} style={inputStyle}>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>

              <input type="number" placeholder="قیمت ($)" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required style={inputStyle} />
              <input type="number" placeholder="قیمت قبلی (optional)" value={form.oldPrice} onChange={(e) => setForm({ ...form, oldPrice: e.target.value })} style={inputStyle} />
              <input type="number" placeholder="موجودی" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} style={inputStyle} />
              <input type="number" placeholder="امتیاز (1-5)" min="1" max="5" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} style={inputStyle} />
              <input placeholder="برچسب فارسی" value={form.badgeFa} onChange={(e) => setForm({ ...form, badgeFa: e.target.value })} style={inputStyle} />
              <input placeholder="Badge English" value={form.badgeEn} onChange={(e) => setForm({ ...form, badgeEn: e.target.value })} style={inputStyle} />
              <textarea
                placeholder="توضیحات فارسی"
                value={form.descFa}
                onChange={(e) => setForm({ ...form, descFa: e.target.value })}
                required
                rows="2"
                style={{ ...inputStyle, resize: 'vertical' }}
              />
              <textarea
                placeholder="Description English"
                value={form.descEn}
                onChange={(e) => setForm({ ...form, descEn: e.target.value })}
                required
                rows="2"
                style={{ ...inputStyle, resize: 'vertical' }}
              />

              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" style={{ flex: 1, padding: '12px', background: '#C8972E', border: 'none', color: '#08121F', fontFamily: 'Cinzel, serif', fontSize: '10px', letterSpacing: '3px', cursor: 'pointer', fontWeight: '700' }}>
                  {editing ? 'بروزرسانی' : 'ایجاد'}
                </button>
                {editing && (
                  <button type="button" onClick={resetForm} style={{ padding: '12px', background: 'none', border: '1px solid rgba(200,151,46,0.25)', color: '#C8972E', fontFamily: 'Cinzel, serif', fontSize: '10px', letterSpacing: '3px', cursor: 'pointer' }}>
                    لغو
                  </button>
                )}
              </div>
            </form>
          </div>

          <div>
            <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '13px', letterSpacing: '3px', color: '#C8972E', marginBottom: '20px' }}>
              محصولات ({products.length})
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {products.map((p) => (
                <div key={p._id} style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', alignItems: 'center', gap: '15px', padding: '15px', border: '1px solid rgba(26,58,107,0.3)', background: 'rgba(10,20,35,0.5)' }}>
                  <div>
                    <div style={{ fontSize: '14px', color: '#F4EDD8', marginBottom: '4px' }}>{p.nameEn}</div>
                    <div style={{ fontSize: '12px', color: '#8B9AB5' }}>
                      {p.nameFa} · ${p.price} · {p.category} · موجودی: {p.stock}
                    </div>
                  </div>
                  <button onClick={() => startEdit(p)} style={{ background: 'none', border: '1px solid rgba(200,151,46,0.25)', color: '#C8972E', padding: '6px 14px', fontSize: '10px', fontFamily: 'Cinzel, serif', letterSpacing: '2px', cursor: 'pointer' }}>
                    ویرایش
                  </button>
                  <button onClick={() => handleDelete(p)} style={{ background: 'none', border: '1px solid rgba(224,0,0,0.3)', color: '#e05', padding: '6px 14px', fontSize: '10px', fontFamily: 'Cinzel, serif', letterSpacing: '2px', cursor: 'pointer' }}>
                    حذف
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div>
          <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '13px', letterSpacing: '3px', color: '#C8972E', marginBottom: '20px' }}>
            سفارشات ({orders.length})
          </h3>
          {orders.length === 0 ? (
            <p style={{ color: '#8B9AB5' }}>هنوز سفارشی ثبت نشده</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {orders.map((order) => (
                <div key={order._id} style={{ padding: '20px', border: '1px solid rgba(26,58,107,0.3)', background: 'rgba(10,20,35,0.5)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                    <span style={{ fontFamily: 'Cinzel, serif', color: '#C8972E', fontSize: '12px' }}>سفارش #{order._id.slice(-8)}</span>
                    <span style={{ color: '#F4EDD8', fontSize: '14px' }}>${order.total}</span>
                  </div>
                  <div style={{ fontSize: '12px', color: '#8B9AB5', marginBottom: '10px' }}>
                    {order.items?.map((item) => `${item.nameEn} x${item.qty}`).join(', ')}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <select
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                      style={{ padding: '6px 10px', background: 'rgba(26,58,107,0.2)', border: '1px solid rgba(200,151,46,0.2)', color: '#F4EDD8', fontSize: '11px' }}
                    >
                      <option value="pending">در انتظار</option>
                      <option value="processing">در حال پردازش</option>
                      <option value="shipped">ارسال شده</option>
                      <option value="delivered">تحویل داده شده</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  background: 'rgba(26,58,107,0.15)',
  border: '1px solid rgba(200,151,46,0.2)',
  color: '#F4EDD8',
  fontFamily: "'Vazirmatn', sans-serif",
  fontSize: '13px',
  outline: 'none',
};
