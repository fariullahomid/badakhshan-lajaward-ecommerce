import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Auth({ mode = 'login', role = 'customer', onClose }) {
  const { login, register } = useAuth();
  const [isLogin, setIsLogin] = useState(mode === 'login');
  const [form, setForm] = useState({ email: '', password: '', name: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isLogin) {
        login(form.email, form.password);
      } else {
        register({ ...form, role });
        setIsLogin(true);
        setError('حساب ایجاد شد! لطفاً وارد شوید.');
        return;
      }
      onClose?.();
    } catch (err) {
      setError(err.message);
    }
  };

  const inputStyle = {
    width: '100%', padding: '12px 14px', background: 'rgba(26,58,107,0.15)',
    border: '1px solid rgba(200,151,46,0.2)', color: '#F4EDD8',
    fontFamily: "'Vazirmatn', sans-serif", fontSize: '13px', outline: 'none',
    marginBottom: '12px'
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 3000,
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px'
    }}>
      <div style={{
        background: '#0B1929', border: '1px solid rgba(200,151,46,0.25)',
        padding: '40px', width: '100%', maxWidth: '400px', position: 'relative'
      }}>
        <button onClick={onClose} style={{
          position: 'absolute', top: '15px', right: '15px', background: 'none',
          border: '1px solid rgba(200,151,46,0.25)', color: '#F4EDD8',
          width: '30px', height: '30px', cursor: 'pointer', fontSize: '16px'
        }}>✕</button>
        
        <h2 style={{
          fontFamily: 'Cinzel, serif', fontSize: '16px', letterSpacing: '3px',
          color: '#C8972E', marginBottom: '30px', textAlign: 'center'
        }}>
          {isLogin ? (role === 'seller' ? 'ورود فروشنده' : 'ورود مشتری') : (role === 'seller' ? 'ثبت نام فروشنده' : 'ثبت نام مشتری')}
        </h2>
        
        {error && <div style={{
          padding: '10px', background: error.includes('ایجاد') ? 'rgba(200,151,46,0.1)' : 'rgba(224,0,0,0.1)',
          border: `1px solid ${error.includes('ایجاد') ? 'rgba(200,151,46,0.3)' : 'rgba(224,0,0,0.3)'}`,
          color: error.includes('ایجاد') ? '#C8972E' : '#e05', fontSize: '12px', marginBottom: '20px', textAlign: 'center'
        }}>{error}</div>}
        
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <input type="text" placeholder="نام" value={form.name} onChange={e => setForm({...form, name: e.target.value})}
              style={inputStyle} required />
          )}
          <input type="email" placeholder="ایمیل" value={form.email} onChange={e => setForm({...form, email: e.target.value})}
            style={inputStyle} required />
          <input type="password" placeholder="رمز عبور" value={form.password} onChange={e => setForm({...form, password: e.target.value})}
            style={inputStyle} required />
          
          <button type="submit" style={{
            width: '100%', padding: '14px', background: '#C8972E', border: 'none',
            color: '#08121F', fontFamily: 'Cinzel, serif', fontSize: '11px',
            letterSpacing: '3px', cursor: 'pointer', fontWeight: '700'
          }}>
            {isLogin ? 'ورود' : 'ثبت نام'}
          </button>
        </form>
        
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <button onClick={() => setIsLogin(!isLogin)} style={{
            background: 'none', border: 'none', color: '#8B9AB5', fontSize: '12px',
            cursor: 'pointer', fontFamily: 'Vazirmatn, sans-serif'
          }}>
            {isLogin ? 'ثبت نام جدید' : 'حساب دارید؟ ورود'}
          </button>
        </div>
      </div>
    </div>
  );
}