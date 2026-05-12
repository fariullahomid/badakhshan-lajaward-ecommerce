import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiCreateOrder, STORAGE_KEYS } from '../api/client';

export default function Checkout({ cart, cartTotal, onClose, onComplete }) {
  const { user } = useAuth();
  const [form, setForm] = useState({ name: '', phone: '', address: '', city: '', country: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      setError('لطفاً ابتدا وارد شوید');
      return;
    }

    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    if (!token) {
      setError('لطفاً دوباره وارد شوید');
      return;
    }

    setLoading(true);
    setError('');
    try {
      await apiCreateOrder(token, {
        items: cart.map((item) => ({
          productId: item.id,
          nameEn: item.nameEn,
          nameFa: item.nameFa,
          price: item.price,
          qty: item.qty,
        })),
        shippingAddress: form,
      });

      onComplete?.();
    } catch (err) {
      setError(err?.message || 'خطا در ثبت سفارش');
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '12px 14px',
    background: 'rgba(26,58,107,0.15)',
    border: '1px solid rgba(200,151,46,0.2)',
    color: '#F4EDD8',
    fontFamily: "'Vazirmatn', sans-serif",
    fontSize: '13px',
    outline: 'none',
    marginBottom: '12px',
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.85)',
        zIndex: 3000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        overflowY: 'auto',
      }}
    >
      <div
        style={{
          background: '#0B1929',
          border: '1px solid rgba(200,151,46,0.25)',
          padding: '40px',
          width: '100%',
          maxWidth: '500px',
          position: 'relative',
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '15px',
            right: '15px',
            background: 'none',
            border: '1px solid rgba(200,151,46,0.25)',
            color: '#F4EDD8',
            width: '30px',
            height: '30px',
            cursor: 'pointer',
            fontSize: '16px',
          }}
        >
          ✕
        </button>

        <h2
          style={{
            fontFamily: 'Cinzel, serif',
            fontSize: '16px',
            letterSpacing: '3px',
            color: '#C8972E',
            marginBottom: '10px',
            textAlign: 'center',
          }}
        >
          تسویه حساب
        </h2>

        <div
          style={{
            textAlign: 'center',
            marginBottom: '30px',
            fontSize: '14px',
            color: '#8B9AB5',
          }}
        >
          مجموع: <span style={{ color: '#C8972E', fontSize: '18px' }}>${cartTotal}</span>
        </div>

        {error && (
          <div
            style={{
              padding: '10px',
              background: 'rgba(224,0,0,0.1)',
              border: '1px solid rgba(224,0,0,0.3)',
              color: '#e05',
              fontSize: '12px',
              marginBottom: '20px',
              textAlign: 'center',
            }}
          >
            {error}
          </div>
        )}

        {!user && (
          <div
            style={{
              padding: '15px',
              background: 'rgba(200,151,46,0.1)',
              border: '1px solid rgba(200,151,46,0.3)',
              color: '#C8972E',
              fontSize: '12px',
              marginBottom: '20px',
              textAlign: 'center',
            }}
          >
            لطفاً ابتدا وارد شوید یا ثبت نام کنید
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="نام کامل"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            style={inputStyle}
            required
          />
          <input
            type="tel"
            placeholder="شماره تماس"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            style={inputStyle}
            required
          />
          <input
            type="text"
            placeholder="آدرس"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            style={inputStyle}
            required
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <input
              type="text"
              placeholder="شهر"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              style={inputStyle}
              required
            />
            <input
              type="text"
              placeholder="کشور"
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
              style={inputStyle}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading || !user}
            style={{
              width: '100%',
              padding: '14px',
              background: '#C8972E',
              border: 'none',
              color: '#08121F',
              fontFamily: 'Cinzel, serif',
              fontSize: '11px',
              letterSpacing: '3px',
              cursor: 'pointer',
              fontWeight: '700',
              opacity: loading || !user ? 0.7 : 1,
              marginTop: '10px',
            }}
          >
            {loading ? '...' : 'ثبت سفارش'}
          </button>
        </form>
      </div>
    </div>
  );
}
