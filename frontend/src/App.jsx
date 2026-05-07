import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import Auth from './components/Auth'
import CustomerDashboard from './components/CustomerDashboard'
import SellerDashboard from './components/SellerDashboard'
import AdminDashboard from './components/AdminDashboard'

const FALLBACK_PRODUCTS = [
  { id: '1', nameFa: 'انگشتر لاجورد سلطنتی', nameEn: 'Royal Lapis Ring', category: 'women', price: 185, oldPrice: 220, rating: 5, badgeFa: 'پرفروش', badgeEn: 'BESTSELLER', descFa: 'انگشتر نقره با سنگ لاجورد درجه A از معادن سار-ای-سنگ، طرح دست‌تراش فیروزه‌ای', descEn: 'Sterling silver ring with Grade A lapis from Sar-e-Sang mines, hand-carved turquoise motif' },
  { id: '2', nameFa: 'گردنبند لاجورد افغان', nameEn: 'Afghan Lapis Necklace', category: 'women', price: 340, oldPrice: null, rating: 5, badgeFa: 'جدید', badgeEn: 'NEW', descFa: 'گردنبند طلا ۱۸ عیار با لاجورد اصیل بدخشان و زنجیر بافت دستی', descEn: '18K gold necklace with authentic Badakhshan lapis and hand-woven chain' },
  { id: '3', nameFa: 'دستبند لاجورد و نقره', nameEn: 'Lapis & Silver Bracelet', category: 'women', price: 145, oldPrice: 175, rating: 4, badgeFa: null, badgeEn: null, descFa: 'دستبند نقره با مهره‌های لاجورد طبیعی و قفل مگنتی استیل', descEn: 'Silver bracelet with natural lapis beads and stainless steel magnetic clasp' },
  { id: '4', nameFa: 'انگشتر مردانه لاجورد', nameEn: "Men's Lapis Ring", category: 'men', price: 210, oldPrice: null, rating: 5, badgeFa: 'پرفروش', badgeEn: 'BESTSELLER', descFa: 'انگشتر مردانه نقره با لاجورد درشت و حکاکی خطاطی', descEn: "Men's silver ring with bold lapis stone and calligraphic engraving" },
  { id: '5', nameFa: 'تسبیح لاجورد ۳۳ مهره', nameEn: '33-Bead Lapis Tasbih', category: 'tasbih', price: 125, oldPrice: null, rating: 5, badgeFa: 'اصیل', badgeEn: 'AUTHENTIC', descFa: 'تسبیح ۳۳ مهره لاجورد طبیعی با استرکاک نقره‌کوب', descEn: '33-bead natural lapis tasbih with silver-knotted tassel' },
  { id: '6', nameFa: 'ست گوشواره و گردنبند', nameEn: 'Earring & Necklace Set', category: 'sets', price: 450, oldPrice: 520, rating: 5, badgeFa: 'تخفیف', badgeEn: 'SALE', descFa: 'ست کامل گوشواره و گردنبند لاجورد با جعبه چوبی گواهی', descEn: 'Complete lapis earring & necklace set with wooden certificate box' },
  { id: '7', nameFa: 'اکسسوری دکمه سردست', nameEn: 'Lapis Cufflinks', category: 'men', price: 95, oldPrice: null, rating: 4, badgeFa: null, badgeEn: null, descFa: 'دکمه سردست نقره با لاجورد گرد و روکش رودیوم', descEn: 'Silver cufflinks with round lapis and rhodium plating' },
  { id: '8', nameFa: 'تسبیح ۹۹ مهره لاجورد', nameEn: '99-Bead Lapis Tasbih', category: 'tasbih', price: 280, oldPrice: 320, rating: 5, badgeFa: 'مجلل', badgeEn: 'LUXURY', descFa: 'تسبیح ۹۹ مهره لاجورد درجه A با جعبه مخمل و گواهی', descEn: 'Grade A 99-bead lapis tasbih with velvet box and certificate' },
  { id: '9', nameFa: 'انگشتر طلا و لاجورد', nameEn: 'Gold & Lapis Ring', category: 'women', price: 395, oldPrice: null, rating: 5, badgeFa: 'لوکس', badgeEn: 'LUXURY', descFa: 'انگشتر طلا ۱۸ عیار با لاجورد بیضی و هاله الماس micro-pave', descEn: '18K gold ring with oval lapis and diamond micro-pave halo' },
  { id: '10', nameFa: 'ست تسبیح و انگشتر', nameEn: 'Tasbih & Ring Set', category: 'sets', price: 320, oldPrice: 380, rating: 4, badgeFa: 'هدایا', badgeEn: 'GIFT', descFa: 'ست هدیه تسبیح ۳۳ مهره و انگشتر لاجورد در جعبه چرم', descEn: 'Gift set of 33-bead tasbih and lapis ring in leather box' },
  { id: '11', nameFa: 'گوشواره لاجورد اشکی', nameEn: 'Teardrop Lapis Earrings', category: 'women', price: 160, oldPrice: null, rating: 4, badgeFa: null, badgeEn: null, descFa: 'گوشواره نقره با لاجورد اشکی و قلاب طلا', descEn: 'Silver earrings with teardrop lapis and gold hooks' },
  { id: '12', nameFa: 'تسبیح تزئینی ۶۶ مهره', nameEn: '66-Bead Decorative Tasbih', category: 'tasbih', price: 195, oldPrice: null, rating: 5, badgeFa: null, badgeEn: null, descFa: 'تسبیح ۶۶ مهره لاجورد با مهره‌های طلایی جداکننده', descEn: '66-bead lapis tasbih with gold separator beads' },
];

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [userRole, setUserRole] = useState(null)

  useEffect(() => {
    // Check if user is already logged in
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser)
        setUser(parsedUser)
        setUserRole(parsedUser.role || 'customer')
      } catch (err) {
        console.error('Failed to parse stored user:', err)
        localStorage.removeItem('user')
        localStorage.removeItem('token')
      }
    }
    setLoading(false)
  }, [])

  const handleLoginSuccess = (userData) => {
    setUser(userData)
    setUserRole(userData.role || 'customer')
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    localStorage.removeItem('adminToken')
    setUser(null)
    setUserRole(null)
  }

  if (loading) {
    return <div className="loading">Loading...</div>
  }

  return (
    <Router>
      <Routes>
        {/* Landing page - show if not logged in */}
        {!user ? (
          <>
            <Route path="/" element={<LandingPage />} />
            <Route path="/auth" element={
              <Auth onLoginSuccess={handleLoginSuccess} initialMode="login" />
            } />
            <Route path="/register" element={
              <Auth onLoginSuccess={handleLoginSuccess} initialMode="register" />
            } />
            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        ) : (
          <>
            {/* Customer Dashboard */}
            {userRole === 'customer' && (
              <>
                <Route path="/dashboard" element={
                  <CustomerDashboard user={user} onLogout={handleLogout} />
                } />
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
              </>
            )}

            {/* Seller Dashboard */}
            {(userRole === 'seller' || userRole === 'admin') && (
              <>
                <Route path="/seller" element={
                  <SellerDashboard onLogout={handleLogout} />
                } />
                <Route path="/" element={<Navigate to="/seller" replace />} />
              </>
            )}

            {/* Old Admin Dashboard - for backward compatibility */}
            {userRole === 'admin' && (
              <Route path="/admin" element={
                <AdminDashboard />
              } />
            )}

            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        )}
      </Routes>
    </Router>
  )
}

// Landing Page Component
function LandingPage() {
  return (
    <div className="landing-page">
      <header className="landing-header">
        <div className="logo">💎 Badakhshan Lajaward</div>
        <nav className="landing-nav">
          <a href="/auth" className="btn btn-login">Login</a>
          <a href="/register" className="btn btn-register">Register</a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-content">
          <h1>Premium Lapis Lazuli Jewelry</h1>
          <p>Authentic gemstones from Badakhshan, Afghanistan</p>
          <a href="/auth" className="btn btn-primary">Shop Now</a>
        </div>
      </section>

      <section className="features">
        <div className="feature">
          <div className="feature-icon">🔐</div>
          <h3>Secure Shopping</h3>
          <p>Safe and encrypted transactions</p>
        </div>
        <div className="feature">
          <div className="feature-icon">🎁</div>
          <h3>Premium Quality</h3>
          <p>Authentic Badakhshan Lapis</p>
        </div>
        <div className="feature">
          <div className="feature-icon">🚚</div>
          <h3>Fast Delivery</h3>
          <p>Quick and reliable shipping</p>
        </div>
      </section>

      <footer className="landing-footer">
        <p>&copy; 2024 Badakhshan Lajaward. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
  const [cartOpen, setCartOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalProduct, setModalProduct] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlist, setWishlist] = useState(new Set());
  const [navScrolled, setNavScrolled] = useState(false);
  const [nlMsg, setNlMsg] = useState('');
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const cursorRef = useRef(null);
  const cursorRingRef = useRef(null);
  const location = useLocation();

  const t = (fa, en) => lang === 'en' ? en : fa;

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const toggleLang = () => setLang(prev => prev === 'fa' ? 'en' : 'fa');
  const openCart = () => setCartOpen(true);
  const closeCart = () => setCartOpen(false);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      return [...prev, { ...product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(item => item.id !== id));
  const updateQty = (id, delta) => setCart(prev => prev.map(item => {
    if (item.id !== id) return item;
    return { ...item, qty: Math.max(1, item.qty + delta) };
  }));

  const filterProducts = (cat) => {
    setActiveFilter(cat);
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  const openModal = (product) => { setModalProduct(product); setModalOpen(true); };
  const closeModal = () => { setModalOpen(false); setModalProduct(null); };

  const toggleWishlist = (id) => {
    setWishlist(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const subscribeNL = () => {
    const email = document.getElementById('nlEmail')?.value;
    if (email && email.includes('@')) {
      setNlMsg(t('با تشکر! شما مشترک شدید.', 'Thank you! You are subscribed.'));
      document.getElementById('nlEmail').value = '';
      setTimeout(() => setNlMsg(''), 3000);
    } else {
      setNlMsg(t('لطفاً ایمیل معتبر وارد کنید.', 'Please enter a valid email.'));
    }
  };

  useEffect(() => {
    document.body.classList.toggle('en', lang === 'en');
    document.querySelectorAll('[data-en][data-fa]').forEach(el => {
      el.textContent = lang === 'en' ? el.dataset.en : el.dataset.fa;
    });
  }, [lang]);

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onMouseMove = (e) => {
      if (cursorRef.current) { cursorRef.current.style.left = e.clientX + 'px'; cursorRef.current.style.top = e.clientY + 'px'; }
      if (cursorRingRef.current) { cursorRingRef.current.style.left = e.clientX + 'px'; cursorRingRef.current.style.top = e.clientY + 'px'; }
    };
    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  useEffect(() => {
    setProductsLoading(true);
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        const mapped = (Array.isArray(data) ? data : []).map(p => ({ ...p, id: p._id }));
        setProducts(mapped);
      })
      .catch(() => setProducts(FALLBACK_PRODUCTS))
      .finally(() => setProductsLoading(false));
  }, []);

  const filteredProducts = useMemo(() => {
    let list = products;
    if (activeFilter !== 'all') list = list.filter(p => p.category === activeFilter);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(p => p.nameEn.toLowerCase().includes(q) || p.nameFa.includes(q) || p.descFa.includes(q) || p.descEn.toLowerCase().includes(q));
    }
    return list;
  }, [activeFilter, searchQuery, products]);

  const cartTotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.qty, 0), [cart]);
  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);

  if (location.pathname.startsWith('/admin')) {
    return <AdminDashboard />;
  }

  return (
    <>
{/* <!-- Custom Cursor --> */}
<div className="cursor" id="cursor" ref={cursorRef}></div>
<div className="cursor-ring" id="cursorRing" ref={cursorRingRef}></div>

{/* <!-- Navigation --> */}
<nav id="navbar" className={navScrolled ? 'scrolled' : ''}>
  <div className="nav-logo" onClick={scrollToTop}>
    <span className="logo-en">Badakhshan Lajaward</span>
    <span className="logo-fa">لاجورد بدخشان</span>
  </div>
  <ul className="nav-links">
    <li><a href="#story" data-en="Our Story" data-fa="داستان ما">داستان ما</a></li>
    <li><a href="#categories" data-en="Collections" data-fa="مجموعه‌ها">مجموعه‌ها</a></li>
    <li><a href="#products" data-en="Shop" data-fa="فروشگاه">فروشگاه</a></li>
    <li><a href="#process" data-en="Craftsmanship" data-fa="هنر ساخت">هنر ساخت</a></li>
    <li><a href="#contact" data-en="Contact" data-fa="تماس">تماس</a></li>
  </ul>
  <div className="nav-actions">
    <div className="search-bar">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
      <input type="text" placeholder={t('جستجو...', 'Search...')} id="searchInput" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
    </div>
    <button className="lang-toggle" id="langBtn" onClick={toggleLang}>{lang === 'fa' ? 'EN' : 'FA'}</button>
    <button className="cart-btn" onClick={openCart}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
      <span className="cart-count" id="cartCount">{cartCount}</span>
    </button>
  </div>
</nav>

{/* <!-- Hero Section --> */}
<section className="hero">
  <div className="hero-bg"></div>
  <div className="hero-orb hero-orb-1"></div>
  <div className="hero-orb hero-orb-2"></div>
  <div className="hero-orb hero-orb-3"></div>

  <div className="hero-stone">
    <svg className="stone-svg" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="lapG" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#4A7EC5"/>
          <stop offset="30%" stopColor="#1E3A6E"/>
          <stop offset="60%" stopColor="#0D2044"/>
          <stop offset="100%" stopColor="#060E1F"/>
        </radialGradient>
        <radialGradient id="lapG2" cx="60%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#6B9BD2" stopOpacity="0.4"/>
          <stop offset="100%" stopColor="transparent"/>
        </radialGradient>
        <radialGradient id="goldVein" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#C8972E" stopOpacity="0.8"/>
          <stop offset="100%" stopColor="#C8972E" stopOpacity="0"/>
        </radialGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="8" result="blur"/>
          <feComposite in="SourceGraphic" in2="blur" operator="over"/>
        </filter>
      </defs>
      {/* <!-- Main stone body - rough lapis shape --> */}
      <polygon points="200,40 310,90 360,180 340,290 260,355 140,360 70,290 55,175 100,85" fill="url(#lapG)" />
      <polygon points="200,40 310,90 360,180 340,290 260,355 140,360 70,290 55,175 100,85" fill="url(#lapG2)" />
      {/* <!-- Gold veins (pyrite) --> */}
      <path d="M120,120 Q180,95 240,130 Q270,145 300,160" stroke="#C8972E" strokeWidth="1.5" fill="none" opacity="0.6"/>
      <path d="M90,200 Q130,185 160,210 Q190,230 230,220" stroke="#C8972E" strokeWidth="1" fill="none" opacity="0.4"/>
      <path d="M170,250 Q210,235 250,260 Q280,275 310,265" stroke="#E8B84B" strokeWidth="1.2" fill="none" opacity="0.5"/>
      <path d="M140,170 Q165,155 185,175" stroke="#C8972E" strokeWidth="2" fill="none" opacity="0.7"/>
      {/* <!-- White calcite patches --> */}
      <ellipse cx="160" cy="150" rx="18" ry="10" fill="white" opacity="0.06" transform="rotate(-20 160 150)"/>
      <ellipse cx="270" cy="220" rx="12" ry="7" fill="white" opacity="0.05" transform="rotate(15 270 220)"/>
      {/* <!-- Highlight --> */}
      <ellipse cx="155" cy="130" rx="50" ry="30" fill="url(#lapG2)" opacity="0.5" transform="rotate(-15 155 130)"/>
      {/* <!-- Sparkle points --> */}
      <circle cx="180" cy="125" r="2" fill="#E8B84B" opacity="0.9" filter="url(#glow)"/>
      <circle cx="260" cy="155" r="1.5" fill="#F5D98A" opacity="0.7"/>
      <circle cx="150" cy="220" r="1.5" fill="#C8972E" opacity="0.6"/>
      <circle cx="300" cy="240" r="2" fill="#E8B84B" opacity="0.5"/>
      {/* <!-- Edge shimmer --> */}
      <polygon points="200,40 310,90 360,180 340,290 260,355 140,360 70,290 55,175 100,85" fill="none" stroke="#2A5298" strokeWidth="1.5" opacity="0.5"/>
      <polygon points="200,40 310,90 360,180 340,290 260,355 140,360 70,290 55,175 100,85" fill="none" stroke="#C8972E" strokeWidth="0.5" opacity="0.3"/>
    </svg>
  </div>

  <div className="hero-content">
    <div className="hero-badge">
      <div className="dot"></div>
      <span data-en="Authentic · Badakhshan · Afghanistan" data-fa="اصیل · بدخشان · افغانستان">اصیل · بدخشان · افغانستان</span>
    </div>
    <h1 className="hero-title-en">Badakhshan<br/>Lajaward</h1>
    <h2 className="hero-title-fa">هنر لاجورد<br/>از دل بدخشان</h2>
    <div className="hero-divider"></div>
    <p className="hero-sub fa" data-en="Rare lapis lazuli from the ancient mines of Badakhshan, Afghanistan — hand-crafted into timeless jewelry that carries centuries of heritage." data-fa="لاجورد نایاب از معادن کهن بدخشان افغانستان — دست‌ساز در قالب زیورآلاتی بی‌زمان که قرن‌ها میراث را در خود دارد.">لاجورد نایاب از معادن کهن بدخشان افغانستان — دست‌ساز در قالب زیورآلاتی بی‌زمان که قرن‌ها میراث را در خود دارد.</p>
    <div className="hero-actions">
      <a href="#products" className="btn-primary"><span data-en="Explore Collection" data-fa="کاوش مجموعه">کاوش مجموعه</span></a>
      <a href="#story" className="btn-outline" data-en="Our Story" data-fa="داستان ما">داستان ما</a>
    </div>
  </div>

  <div className="hero-scroll">
    <span data-en="Scroll" data-fa="اسکرول">اسکرول</span>
    <div className="scroll-line"></div>
  </div>
</section>

{/* <!-- Marquee --> */}
<div className="marquee-section">
  <div className="marquee-track" id="marqueeTrack">
    {/* <!-- Items duplicated for seamless loop --> */}
    <div className="marquee-item"><span className="gem">◆</span><span data-en="Handcrafted Jewelry" data-fa="زیورآلات دست‌ساز">زیورآلات دست‌ساز</span></div>
    <div className="marquee-item"><span className="gem">◆</span><span data-en="Authentic Lapis Lazuli" data-fa="لاجورد اصیل">لاجورد اصیل</span></div>
    <div className="marquee-item"><span className="gem">◆</span><span data-en="Badakhshan Heritage" data-fa="میراث بدخشان">میراث بدخشان</span></div>
    <div className="marquee-item"><span className="gem">◆</span><span data-en="Luxury Afghan Gems" data-fa="سنگ‌های قیمتی افغانی">سنگ‌های قیمتی افغانی</span></div>
    <div className="marquee-item"><span className="gem">◆</span><span data-en="Free Worldwide Shipping" data-fa="ارسال رایگان جهانی">ارسال رایگان جهانی</span></div>
    <div className="marquee-item"><span className="gem">◆</span><span data-en="Certified Authenticity" data-fa="گواهی اصالت">گواهی اصالت</span></div>
    {/* <!-- Duplicate --> */}
    <div className="marquee-item"><span className="gem">◆</span><span>زیورآلات دست‌ساز</span></div>
    <div className="marquee-item"><span className="gem">◆</span><span>لاجورد اصیل</span></div>
    <div className="marquee-item"><span className="gem">◆</span><span>میراث بدخشان</span></div>
    <div className="marquee-item"><span className="gem">◆</span><span>سنگ‌های قیمتی افغانی</span></div>
    <div className="marquee-item"><span className="gem">◆</span><span>ارسال رایگان جهانی</span></div>
    <div className="marquee-item"><span className="gem">◆</span><span>گواهی اصالت</span></div>
  </div>
</div>

{/* <!-- Story Section --> */}
<section id="story">
  <div className="story-section reveal">
    <div className="story-visual">
      <div className="story-frame">
        <svg className="story-lapis-art" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="sg" cx="40%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#3D6FC4"/>
              <stop offset="50%" stopColor="#1A3A6B"/>
              <stop offset="100%" stopColor="#08121F"/>
            </radialGradient>
          </defs>
          <polygon points="150,30 240,75 270,160 240,240 150,270 60,240 30,155 60,70" fill="url(#sg)"/>
          <path d="M80,100 Q130,80 180,110 Q210,125 235,140" stroke="#C8972E" strokeWidth="2" fill="none" opacity="0.7"/>
          <path d="M65,165 Q100,150 135,170" stroke="#E8B84B" strokeWidth="1.5" fill="none" opacity="0.5"/>
          <path d="M130,195 Q170,180 210,200" stroke="#C8972E" strokeWidth="1" fill="none" opacity="0.4"/>
          <circle cx="150" cy="110" r="3" fill="#F5D98A" opacity="0.9"/>
          <circle cx="100" cy="155" r="2" fill="#E8B84B" opacity="0.7"/>
          <circle cx="200" cy="185" r="2.5" fill="#C8972E" opacity="0.8"/>
          <polygon points="150,30 240,75 270,160 240,240 150,270 60,240 30,155 60,70" fill="none" stroke="#2A5298" strokeWidth="1" opacity="0.4"/>
        </svg>
        <div className="story-accent">لاجورد</div>
      </div>
    </div>
    <div className="story-text">
      <div className="section-label" data-en="Our Heritage" data-fa="میراث ما">میراث ما</div>
      <h2 className="section-title-fa" data-en="The Soul of Badakhshan" data-fa="روح بدخشان">روح بدخشان</h2>
      <p className="fa" data-en="For over 6,000 years, the mountains of Badakhshan in northeastern Afghanistan have yielded the world's finest lapis lazuli — the prized blue stone that adorned the golden mask of Tutankhamun and the paintings of the Renaissance masters." data-fa="بیش از ۶۰۰۰ سال است که کوه‌های بدخشان در شمال‌شرق افغانستان، نفیس‌ترین لاجورد جهان را به بشریت هدیه داده‌اند — سنگ آبی ارزشمندی که ماسک طلایی توت‌عنخ‌آمون را آراسته و رنگ‌دانه نقاشی‌های استادان رنسانس بوده است.">بیش از ۶۰۰۰ سال است که کوه‌های بدخشان در شمال‌شرق افغانستان، نفیس‌ترین لاجورد جهان را به بشریت هدیه داده‌اند — سنگ آبی ارزشمندی که ماسک طلایی توت‌عنخ‌آمون را آراسته و رنگ‌دانه نقاشی‌های استادان رنسانس بوده است.</p>
      <p className="fa" data-en="Each piece in our collection is a bridge between this ancient legacy and the modern world — hand-cut, hand-set, and crafted by master artisans who have inherited their skills across generations." data-fa="هر قطعه از مجموعه ما پلی میان این میراث کهن و دنیای مدرن است — دست‌تراش، دست‌ساز، و توسط استادکارانی که مهارت خود را از نسل‌های پیشین به ارث برده‌اند.">هر قطعه از مجموعه ما پلی میان این میراث کهن و دنیای مدرن است — دست‌تراش، دست‌ساز، و توسط استادکارانی که مهارت خود را از نسل‌های پیشین به ارث برده‌اند.</p>
      <div className="story-stats">
        <div className="stat-item">
          <span className="stat-number">6000+</span>
          <span className="stat-label" data-fa="سال تاریخ استخراج" data-en="Years of mining history">سال تاریخ استخراج</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">100%</span>
          <span className="stat-label" data-fa="اصیل و دست‌ساز" data-en="Authentic & handcrafted">اصیل و دست‌ساز</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">500+</span>
          <span className="stat-label" data-fa="مشتری راضی جهانی" data-en="Satisfied global customers">مشتری راضی جهانی</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">50+</span>
          <span className="stat-label" data-fa="طراحی منحصربه‌فرد" data-en="Unique designs">طراحی منحصربه‌فرد</span>
        </div>
      </div>
    </div>
  </div>
</section>

{/* <!-- Categories Section --> */}
<section id="categories" className="categories-section">
  <div className="reveal">
    <div className="section-label" data-en="Collections" data-fa="مجموعه‌ها">مجموعه‌ها</div>
    <h2 className="section-title" data-en="Explore Our World" data-fa="دنیای ما را کشف کنید">دنیای ما را کشف کنید</h2>
  </div>
  <div className="categories-grid reveal">
    <div className="cat-card" onClick={() => filterProducts('women')}>
      <div className="cat-card-bg"></div>
      <div className="cat-icon-wrap">
        <svg className="cat-icon" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <defs><radialGradient id="cg1" cx="35%" cy="35%" r="65%"><stop offset="0%" stopColor="#4A7EC5"/><stop offset="100%" stopColor="#0D2044"/></radialGradient></defs>
          {/* <!-- Necklace --> */}
          <circle cx="50" cy="40" r="22" fill="none" stroke="#C8972E" strokeWidth="1.5"/>
          <circle cx="50" cy="62" r="14" fill="url(#cg1)" stroke="#2A5298" strokeWidth="1"/>
          <circle cx="50" cy="62" r="10" fill="#1A3A6B"/>
          <circle cx="45" cy="57" r="2" fill="#6B9BD2" opacity="0.6"/>
          <path d="M35,40 Q50,30 65,40" stroke="#E8B84B" strokeWidth="1" fill="none" opacity="0.6"/>
        </svg>
      </div>
      <div className="cat-content">
        <div className="cat-name-en" data-en="Women's Collection" data-fa="مجموعه زنانه">مجموعه زنانه</div>
        <div className="cat-name-fa" data-en="Rings · Necklaces · Earrings · Bracelets" data-fa="انگشتر · گردنبند · گوشواره · دستبند">انگشتر · گردنبند · گوشواره · دستبند</div>
        <div className="cat-count" data-en="32 pieces" data-fa="۳۲ قطعه">۳۲ قطعه</div>
      </div>
      <div className="cat-arrow">→</div>
    </div>
    <div className="cat-card" onClick={() => filterProducts('men')}>
      <div className="cat-card-bg"></div>
      <div className="cat-icon-wrap">
        <svg className="cat-icon" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <defs><radialGradient id="cg2" cx="35%" cy="35%" r="65%"><stop offset="0%" stopColor="#3D6FC4"/><stop offset="100%" stopColor="#0A1628"/></radialGradient></defs>
          {/* <!-- Ring --> */}
          <circle cx="50" cy="50" r="28" fill="none" stroke="#C8972E" strokeWidth="2"/>
          <circle cx="50" cy="50" r="18" fill="url(#cg2)" stroke="#2A5298" strokeWidth="1.5"/>
          <polygon points="50,30 58,44 74,44 62,54 66,70 50,60 34,70 38,54 26,44 42,44" fill="#1A3A6B" stroke="#C8972E" strokeWidth="0.8" opacity="0.8"/>
        </svg>
      </div>
      <div className="cat-content">
        <div className="cat-name-en" data-en="Men's Collection" data-fa="مجموعه مردانه">مجموعه مردانه</div>
        <div className="cat-name-fa" data-en="Rings · Tasbih · Cufflinks" data-fa="انگشتر · تسبیح · اکسسوری">انگشتر · تسبیح · اکسسوری</div>
        <div className="cat-count" data-en="18 pieces" data-fa="۱۸ قطعه">۱۸ قطعه</div>
      </div>
      <div className="cat-arrow">→</div>
    </div>
    <div className="cat-card" onClick={() => filterProducts('sets')}>
      <div className="cat-card-bg"></div>
      <div className="cat-icon-wrap">
        <svg className="cat-icon" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <defs><radialGradient id="cg3" cx="40%" cy="40%" r="60%"><stop offset="0%" stopColor="#4A7EC5"/><stop offset="100%" stopColor="#060E1F"/></radialGradient></defs>
          <polygon points="50,15 62,38 88,38 68,54 76,78 50,62 24,78 32,54 12,38 38,38" fill="url(#cg3)" stroke="#C8972E" strokeWidth="1"/>
          <polygon points="50,25 59,43 79,43 64,54 70,72 50,60 30,72 36,54 21,43 41,43" fill="none" stroke="#E8B84B" strokeWidth="0.5" opacity="0.5"/>
        </svg>
      </div>
      <div className="cat-content">
        <div className="cat-name-en" data-en="Jewelry Sets" data-fa="ست زیورآلات">ست زیورآلات</div>
        <div className="cat-name-fa" data-en="Complete matching collections" data-fa="مجموعه‌های ست کامل">مجموعه‌های ست کامل</div>
        <div className="cat-count" data-en="12 sets" data-fa="۱۲ ست">۱۲ ست</div>
      </div>
      <div className="cat-arrow">→</div>
    </div>
    <div className="cat-card" onClick={() => filterProducts('tasbih')}>
      <div className="cat-card-bg"></div>
      <div className="cat-icon-wrap">
        <svg className="cat-icon" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <defs><radialGradient id="cg4" cx="30%" cy="30%" r="70%"><stop offset="0%" stopColor="#5A8ED4"/><stop offset="100%" stopColor="#0D2044"/></radialGradient></defs>
          <circle cx="50" cy="25" r="10" fill="url(#cg4)" stroke="#C8972E" strokeWidth="1"/>
          <circle cx="75" cy="50" r="8" fill="url(#cg4)" stroke="#C8972E" strokeWidth="1"/>
          <circle cx="60" cy="75" r="8" fill="url(#cg4)" stroke="#C8972E" strokeWidth="1"/>
          <circle cx="35" cy="72" r="8" fill="url(#cg4)" stroke="#C8972E" strokeWidth="1"/>
          <circle cx="22" cy="48" r="8" fill="url(#cg4)" stroke="#C8972E" strokeWidth="1"/>
          <path d="M50,35 Q65,40 73,50 Q80,63 62,73 Q48,80 38,72 Q25,65 24,52 Q22,38 40,28" stroke="#C8972E" strokeWidth="1" fill="none" opacity="0.5"/>
        </svg>
      </div>
      <div className="cat-content">
        <div className="cat-name-en" data-en="Tasbih & Beads" data-fa="تسبیح و مهره">تسبیح و مهره</div>
        <div className="cat-name-fa" data-en="Prayer beads & decorative" data-fa="تسبیح نماز و تزئینی">تسبیح نماز و تزئینی</div>
        <div className="cat-count" data-en="15 designs" data-fa="۱۵ طراحی">۱۵ طراحی</div>
      </div>
      <div className="cat-arrow">→</div>
    </div>
  </div>
</section>

{/* <!-- Products Section --> */}
<section id="products">
  <div className="products-header reveal">
    <div>
      <div className="section-label" data-en="Shop" data-fa="فروشگاه">فروشگاه</div>
      <h2 className="section-title" data-en="Featured Pieces" data-fa="محصولات ویژه">محصولات ویژه</h2>
    </div>
    <div className="filter-tabs">
      <button className={`filter-tab${activeFilter === 'all' ? ' active' : ''}`} onClick={() => filterProducts('all')} data-en="All" data-fa="همه">همه</button>
      <button className={`filter-tab${activeFilter === 'women' ? ' active' : ''}`} onClick={() => filterProducts('women')} data-en="Women" data-fa="زنانه">زنانه</button>
      <button className={`filter-tab${activeFilter === 'men' ? ' active' : ''}`} onClick={() => filterProducts('men')} data-en="Men" data-fa="مردانه">مردانه</button>
      <button className={`filter-tab${activeFilter === 'sets' ? ' active' : ''}`} onClick={() => filterProducts('sets')} data-en="Sets" data-fa="ست">ست</button>
      <button className={`filter-tab${activeFilter === 'tasbih' ? ' active' : ''}`} onClick={() => filterProducts('tasbih')} data-en="Tasbih" data-fa="تسبیح">تسبیح</button>
    </div>
  </div>
  <div className="products-grid reveal" id="productsGrid">
    {productsLoading ? (
      <p style={{gridColumn:'1/-1', textAlign:'center', color:'var(--text-muted)', fontFamily:'Vazirmatn', padding:'40px'}}>{t('در حال بارگذاری...', 'Loading...')}</p>
    ) : filteredProducts.length === 0 ? (
      <p style={{gridColumn:'1/-1', textAlign:'center', color:'var(--text-muted)', fontFamily:'Vazirmatn', padding:'40px'}}>{t('محصولی یافت نشد.', 'No products found.')}</p>
    ) : (
      filteredProducts.map(p => (
        <div className="product-card" key={p.id}>
          <div className="product-img">
            <svg className="product-gem" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
              <defs><radialGradient id={`pg${p.id}`} cx="35%" cy="35%" r="65%"><stop offset="0%" stopColor="#4A7EC5"/><stop offset="100%" stopColor="#0D2044"/></radialGradient></defs>
              <polygon points="50,15 65,35 85,35 70,50 78,72 50,58 22,72 30,50 15,35 35,35" fill={`url(#pg${p.id})`} stroke="#C8972E" strokeWidth="1"/>
              <circle cx="42" cy="42" r="3" fill="#E8B84B" opacity="0.8"/>
              <circle cx="58" cy="48" r="2" fill="#C8972E" opacity="0.6"/>
            </svg>
            {p.badgeFa && <div className="product-badge">{lang === 'en' ? p.badgeEn : p.badgeFa}</div>}
            <div className="product-overlay">
              <button className="overlay-btn" onClick={() => openModal(p)} title={t('نمایش سریع', 'Quick View')}>👁</button>
              <button className="overlay-btn" onClick={() => addToCart(p)} title={t('افزودن به سبد', 'Add to Cart')}>🛒</button>
              <button className={`overlay-btn wishlist-btn${wishlist.has(p.id) ? ' active' : ''}`} onClick={() => toggleWishlist(p.id)} title={t('علاقه‌مندی', 'Wishlist')}>♥</button>
            </div>
          </div>
          <div className="product-info">
            <div className="product-name-en">{lang === 'en' ? p.nameEn : p.nameFa}</div>
            <div className="product-name-fa">{lang === 'en' ? p.descEn : p.descFa}</div>
            <div className="product-price-row">
              <div className="product-price">{p.oldPrice ? <span className="old">${p.oldPrice}</span> : null}${p.price}</div>
              <div className="product-stars">{'★'.repeat(p.rating)}{'☆'.repeat(5 - p.rating)}</div>
            </div>
          </div>
        </div>
      ))
    )}
  </div>
</section>

{/* <!-- Process Section --> */}
<section id="process" className="process-section">
  <div className="reveal" style={{textAlign: 'center'}}>
    <div className="section-label" style={{justifyContent: 'center'}} data-en="The Art" data-fa="هنر ساخت">هنر ساخت</div>
    <h2 className="section-title" data-en="From Mine to Masterpiece" data-fa="از معدن تا شاهکار">از معدن تا شاهکار</h2>
  </div>
  <div className="process-steps reveal">
    <div className="process-step">
      <div className="step-num">۱</div>
      <h3 className="step-title" data-en="Mining" data-fa="استخراج">استخراج</h3>
      <p className="step-desc fa" data-en="Raw lapis lazuli hand-extracted from the ancient Sar-e-Sang mines of Badakhshan at 5,000m altitude." data-fa="لاجورد خام با دست از معادن کهن سار-ای-سنگ بدخشان در ارتفاع ۵۰۰۰ متری استخراج می‌شود.">لاجورد خام با دست از معادن کهن سار-ای-سنگ بدخشان در ارتفاع ۵۰۰۰ متری استخراج می‌شود.</p>
    </div>
    <div className="process-step">
      <div className="step-num">۲</div>
      <h3 className="step-title" data-en="Selection" data-fa="انتخاب">انتخاب</h3>
      <p className="step-desc fa" data-en="Expert gemologists hand-select only Grade A stones with the deepest royal blue color and golden pyrite veins." data-fa="کارشناسان سنگ‌شناس تنها سنگ‌های درجه A با عمیق‌ترین رنگ آبی سلطنتی و رگه‌های طلایی پیریت را انتخاب می‌کنند.">کارشناسان سنگ‌شناس تنها سنگ‌های درجه A را انتخاب می‌کنند.</p>
    </div>
    <div className="process-step">
      <div className="step-num">۳</div>
      <h3 className="step-title" data-en="Crafting" data-fa="ساخت">ساخت</h3>
      <p className="step-desc fa" data-en="Master artisans shape, polish, and set each stone by hand using centuries-old techniques passed down through generations." data-fa="استادکاران هر سنگ را به دست شکل می‌دهند، صیقل می‌زنند و با تکنیک‌های کهن نسل‌به‌نسل کار می‌کنند.">استادکاران هر سنگ را به دست شکل می‌دهند و با تکنیک‌های کهن کار می‌کنند.</p>
    </div>
    <div className="process-step">
      <div className="step-num">۴</div>
      <h3 className="step-title" data-en="Certified" data-fa="گواهی">گواهی</h3>
      <p className="step-desc fa" data-en="Every piece comes with a certificate of authenticity, detailing the stone's origin, grade, and unique characteristics." data-fa="هر قطعه با گواهی اصالت ارائه می‌شود که مبدأ، درجه و ویژگی‌های منحصر‌به‌فرد سنگ را مشخص می‌کند.">هر قطعه با گواهی اصالت کامل ارائه می‌شود.</p>
    </div>
  </div>
</section>

{/* <!-- Testimonials --> */}
<section id="testimonials">
  <div className="reveal" style={{textAlign: 'center'}}>
    <div className="section-label" style={{justifyContent: 'center'}} data-en="Reviews" data-fa="نظرات مشتریان">نظرات مشتریان</div>
    <h2 className="section-title" data-en="Voices of Our Patrons" data-fa="صدای مشتریان ما">صدای مشتریان ما</h2>
  </div>
  <div className="testimonials-grid reveal">
    <div className="testi-card">
      <div className="testi-quote">"</div>
      <div className="testi-stars">★★★★★</div>
      <p className="testi-text fa" data-en="The lapis ring I ordered is absolutely breathtaking. The depth of color and the quality of craftsmanship far exceeded my expectations. This is true heritage jewelry." data-fa="انگشتر لاجوردی که سفارش دادم واقعاً خیره‌کننده است. عمق رنگ و کیفیت ساخت بسیار فراتر از انتظارم بود. این یک زیورآلات میراثی واقعی است.">انگشتر لاجوردی که سفارش دادم واقعاً خیره‌کننده است. عمق رنگ و کیفیت ساخت بسیار فراتر از انتظارم بود.</p>
      <div className="testi-author">
        <div className="testi-avatar">SC</div>
        <div>
          <div className="testi-name">Sarah Chen</div>
          <div className="testi-loc">Dubai, UAE</div>
        </div>
      </div>
    </div>
    <div className="testi-card">
      <div className="testi-quote">"</div>
      <div className="testi-stars">★★★★★</div>
      <p className="testi-text fa" data-en="I purchased a tasbih set as a gift for my father. He was moved to tears by the authenticity and beauty. Knowing it came from the historic mines of Badakhshan makes it priceless." data-fa="ست تسبیح را به عنوان هدیه برای پدرم خریدم. او از اصالت و زیبایی آن به اشک افتاد. دانستن اینکه از معادن تاریخی بدخشان آمده، آن را بی‌قیمت می‌کند.">ست تسبیح را به عنوان هدیه برای پدرم خریدم. از اصالت و زیبایی آن به اشک افتاد.</p>
      <div className="testi-author">
        <div className="testi-avatar">AR</div>
        <div>
          <div className="testi-name">Ahmad Rashidi</div>
          <div className="testi-loc">Tehran, Iran</div>
        </div>
      </div>
    </div>
    <div className="testi-card">
      <div className="testi-quote">"</div>
      <div className="testi-stars">★★★★★</div>
      <p className="testi-text fa" data-en="The packaging alone felt like unwrapping a treasure. The necklace set is stunning — I've received countless compliments. Truly a luxury brand worth every penny." data-fa="بسته‌بندی به تنهایی مثل باز کردن یک گنج بود. ست گردنبند خیره‌کننده است — تعریف‌های بی‌شماری دریافت کرده‌ام. یک برند لوکس واقعی که ارزش هر قیمتی را دارد.">بسته‌بندی مثل باز کردن یک گنج بود. ست گردنبند خیره‌کننده است.</p>
      <div className="testi-author">
        <div className="testi-avatar">LM</div>
        <div>
          <div className="testi-name">Layla Mansouri</div>
          <div className="testi-loc">London, UK</div>
        </div>
      </div>
    </div>
  </div>
</section>

{/* <!-- Newsletter --> */}
<section className="newsletter-section" id="contact">
  <div className="reveal">
    <div className="section-label" style={{justifyContent: 'center'}} data-en="Stay Connected" data-fa="در ارتباط باشید">در ارتباط باشید</div>
    <h2 className="section-title" data-en="Join the Inner Circle" data-fa="به دایره ما بپیوندید">به دایره ما بپیوندید</h2>
    <p style={{fontFamily:'Vazirmatn',sansSerif: 'sans-serif', fontSize:'14px', color:'var(--text-muted)', maxWidth:'500px', margin:'0 auto', lineHeight:2, position:'relative',zIndex:1}} data-en="Subscribe to receive exclusive previews, early access to new collections, and stories from the heart of Badakhshan." data-fa="برای دریافت پیش‌نمایش اختصاصی، دسترسی زودهنگام به مجموعه‌های جدید و داستان‌هایی از دل بدخشان مشترک شوید.">برای دریافت پیش‌نمایش اختصاصی، دسترسی زودهنگام به مجموعه‌های جدید و داستان‌هایی از دل بدخشان مشترک شوید.</p>
    <div className="newsletter-form">
      <input className="newsletter-input" type="email" placeholder={t('ایمیل شما...', 'Your email...')} id="nlEmail" />
      <button className="newsletter-btn" onClick={subscribeNL} data-en="Subscribe" data-fa="عضویت">عضویت</button>
    </div>
    <p id="nlMsg" style={{fontFamily:'Cinzel',serif: 'serif', fontSize:'11px', color:'var(--gold)', letterSpacing:'2px', marginTop:'15px', height:'20px', position:'relative',zIndex:1}}>{nlMsg}</p>
  </div>
</section>

{/* <!-- Footer --> */}
<footer>
  <div className="footer-top">
    <div className="footer-brand">
      <div className="logo-en">Badakhshan Lajaward</div>
      <div className="logo-fa">لاجورد بدخشان</div>
      <p className="fa" data-en="Bringing the ancient heritage of Badakhshan's lapis lazuli to the world through artisan-crafted luxury jewelry." data-fa="آوردن میراث کهن لاجورد بدخشان به جهان از طریق زیورآلات لوکس دست‌ساز.">آوردن میراث کهن لاجورد بدخشان به جهان از طریق زیورآلات لوکس دست‌ساز.</p>
      <div className="footer-social">
        <a className="social-link" title="Instagram">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
        </a>
        <a className="social-link" title="WhatsApp">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg>
        </a>
        <a className="social-link" title="Telegram">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 2L11 13"/><path d="M22 2L15 22l-4-9-9-4 20-7z"/></svg>
        </a>
        <a className="social-link" title="Facebook">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
        </a>
      </div>
    </div>
    <div className="footer-col">
      <h4 data-en="Shop" data-fa="فروشگاه">فروشگاه</h4>
      <ul>
        <li><a href="#" className="fa" data-en="Women's Jewelry" data-fa="زیورآلات زنانه">زیورآلات زنانه</a></li>
        <li><a href="#" className="fa" data-en="Men's Jewelry" data-fa="زیورآلات مردانه">زیورآلات مردانه</a></li>
        <li><a href="#" className="fa" data-en="Jewelry Sets" data-fa="ست زیورآلات">ست زیورآلات</a></li>
        <li><a href="#" className="fa" data-en="Tasbih" data-fa="تسبیح">تسبیح</a></li>
        <li><a href="#" className="fa" data-en="New Arrivals" data-fa="محصولات جدید">محصولات جدید</a></li>
        <li><a href="#" className="fa" data-en="Sale" data-fa="تخفیف">تخفیف</a></li>
      </ul>
    </div>
    <div className="footer-col">
      <h4 data-en="Info" data-fa="اطلاعات">اطلاعات</h4>
      <ul>
        <li><a href="#" className="fa" data-en="About Us" data-fa="درباره ما">درباره ما</a></li>
        <li><a href="#" className="fa" data-en="Our Story" data-fa="داستان ما">داستان ما</a></li>
        <li><a href="#" className="fa" data-en="Authenticity" data-fa="اصالت">اصالت</a></li>
        <li><a href="#" className="fa" data-en="FAQ" data-fa="سوالات متداول">سوالات متداول</a></li>
        <li><a href="#" className="fa" data-en="Terms & Conditions" data-fa="قوانین و شرایط">قوانین و شرایط</a></li>
        <li><a href="#" className="fa" data-en="Privacy Policy" data-fa="حریم خصوصی">حریم خصوصی</a></li>
      </ul>
    </div>
    <div className="footer-col">
      <h4 data-en="Support" data-fa="پشتیبانی">پشتیبانی</h4>
      <ul>
        <li><a href="#" className="fa" data-en="Contact Us" data-fa="تماس با ما">تماس با ما</a></li>
        <li><a href="#" className="fa" data-en="Track Order" data-fa="پیگیری سفارش">پیگیری سفارش</a></li>
        <li><a href="#" className="fa" data-en="Returns Policy" data-fa="سیاست برگشت">سیاست برگشت</a></li>
        <li><a href="#" className="fa" data-en="Shipping Info" data-fa="اطلاعات ارسال">اطلاعات ارسال</a></li>
        <li><a href="#" className="fa" data-en="Care Guide" data-fa="راهنمای مراقبت">راهنمای مراقبت</a></li>
      </ul>
      <div style={{marginTop:'25px', padding:'15px', border:'1px solid var(--border)'}}>
        <p style={{fontSize:'11px', color:'var(--text-muted)', fontFamily:'Cinzel',serif: 'serif', letterSpacing:'1px', marginBottom:'8px'}} data-en="WHATSAPP" data-fa="واتساپ">واتساپ</p>
        <p style={{fontSize:'14px', color:'var(--gold)', fontFamily:'Cinzel',serif: 'serif'}}>+93 7XX XXX XXXX</p>
      </div>
    </div>
  </div>
  <div className="footer-bottom">
    <p className="footer-copy" data-en="© 2025 Badakhshan Lajaward. All rights reserved." data-fa="© ۱۴۰۴ لاجورد بدخشان. تمام حقوق محفوظ است.">© ۱۴۰۴ لاجورد بدخشان. تمام حقوق محفوظ است.</p>
    <div className="footer-made">
      <span data-en="Made with" data-fa="ساخته‌شده با">ساخته‌شده با</span>
      <span style={{color:'var(--gold)'}}>♥</span>
      <span data-en="for Badakhshan" data-fa="برای بدخشان">برای بدخشان</span>
    </div>
  </div>
</footer>

{/* <!-- Cart Sidebar --> */}
<div className={`cart-overlay${cartOpen ? ' open' : ''}`} id="cartOverlay" onClick={closeCart}></div>
<div className={`cart-sidebar${cartOpen ? ' open' : ''}`} id="cartSidebar">
  <div className="cart-header">
    <h3 data-en="Shopping Cart" data-fa="سبد خرید">سبد خرید</h3>
    <button className="cart-close" onClick={closeCart}>✕</button>
  </div>
  <div className="cart-items" id="cartItems">
    {cart.length === 0 ? (
      <div className="cart-empty">
        <div className="cart-empty-icon">
          <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
        </div>
        <p data-en="Your cart is empty" data-fa="سبد خرید شما خالی است">سبد خرید شما خالی است</p>
      </div>
    ) : (
      cart.map(item => (
        <div className="cart-item" key={item.id}>
          <div className="cart-item-img">
            <svg width="40" height="40" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
              <defs><radialGradient id={`cg${item.id}`} cx="35%" cy="35%" r="65%"><stop offset="0%" stopColor="#4A7EC5"/><stop offset="100%" stopColor="#0D2044"/></radialGradient></defs>
              <polygon points="50,15 65,35 85,35 70,50 78,72 50,58 22,72 30,50 15,35 35,35" fill={`url(#cg${item.id})`} stroke="#C8972E" strokeWidth="1"/>
            </svg>
          </div>
          <div className="cart-item-info">
            <div className="cart-item-name">{lang === 'en' ? item.nameEn : item.nameFa}</div>
            <div className="cart-item-sub">{t('تعداد', 'Qty')}: {item.qty}</div>
            <div className="cart-item-price">${item.price * item.qty}</div>
          </div>
          <div style={{display:'flex', gap:'8px', alignItems:'center'}}>
            <button onClick={() => updateQty(item.id, -1)} style={{background:'none', border:'1px solid var(--border)', color:'var(--ivory)', width:'28px', height:'28px', cursor:'pointer'}}>-</button>
            <span style={{color:'var(--ivory)', fontSize:'13px', minWidth:'20px', textAlign:'center'}}>{item.qty}</span>
            <button onClick={() => updateQty(item.id, 1)} style={{background:'none', border:'1px solid var(--border)', color:'var(--ivory)', width:'28px', height:'28px', cursor:'pointer'}}>+</button>
            <button className="cart-item-remove" onClick={() => removeFromCart(item.id)}>🗑</button>
          </div>
        </div>
      ))
    )}
  </div>
  <div className="cart-footer">
    <div className="cart-total">
      <span data-en="TOTAL" data-fa="مجموع">مجموع</span>
      <span className="cart-total-price" id="cartTotal">${cartTotal}</span>
    </div>
    <button className="checkout-btn" data-en="PROCEED TO CHECKOUT" data-fa="ادامه خرید">ادامه خرید</button>
    <button className="btn-outline" style={{width:'100%', textAlign:'center'}} onClick={closeCart} data-en="Continue Shopping" data-fa="ادامه خرید">ادامه خرید</button>
  </div>
</div>

{/* <!-- Quick View Modal --> */}
<div className={`modal-overlay${modalOpen ? ' open' : ''}`} id="modalOverlay" onClick={closeModal}>
  <div className="modal-box" id="modalBox" onClick={e => e.stopPropagation()}>
    {modalProduct && (
      <>
        <button className="modal-close" onClick={closeModal}>✕</button>
        <div className="modal-img" id="modalImg">
          <svg width="200" height="200" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <defs><radialGradient id="mg" cx="35%" cy="35%" r="65%"><stop offset="0%" stopColor="#4A7EC5"/><stop offset="100%" stopColor="#0D2044"/></radialGradient></defs>
            <polygon points="50,15 65,35 85,35 70,50 78,72 50,58 22,72 30,50 15,35 35,35" fill="url(#mg)" stroke="#C8972E" strokeWidth="1"/>
            <circle cx="42" cy="42" r="3" fill="#E8B84B" opacity="0.8"/>
            <circle cx="58" cy="48" r="2" fill="#C8972E" opacity="0.6"/>
          </svg>
        </div>
        <div className="modal-info" id="modalInfo">
          <div className="modal-cat">{t('زیورآلات لاجورد', 'Lapis Jewelry')}</div>
          <div className="modal-title">{lang === 'en' ? modalProduct.nameEn : modalProduct.nameFa}</div>
          <div className="modal-title-fa">{lang === 'en' ? modalProduct.descEn : modalProduct.descFa}</div>
          <div className="modal-price">${modalProduct.price}{modalProduct.oldPrice ? <span style={{fontSize:'16px', color:'var(--text-muted)', textDecoration:'line-through', marginLeft:'12px'}}>${modalProduct.oldPrice}</span> : null}</div>
          <div className="modal-desc fa">{t('هر قطعه با گواهی اصالت، جعبه مخمل و ارسال رایگان جهانی ارائه می‌شود.', 'Each piece comes with an authenticity certificate, velvet box, and free worldwide shipping.')}</div>
          <div className="modal-attrs">
            <div className="modal-attr"><span className="label">{t('سنگ', 'Stone')}</span><span className="val">{t('لاجورد درجه A', 'Grade A Lapis')}</span></div>
            <div className="modal-attr"><span className="label">{t('مبدأ', 'Origin')}</span><span className="val">{t('بدخشان، افغانستان', 'Badakhshan, Afghanistan')}</span></div>
            <div className="modal-attr"><span className="label">{t('گواهی', 'Certificate')}</span><span className="val">{t('دارد', 'Included')}</span></div>
          </div>
          <button className="modal-add" onClick={() => { addToCart(modalProduct); closeModal(); }}>{t('افزودن به سبد خرید', 'ADD TO CART')}</button>
        </div>
      </>
    )}
  </div>
</div>
    </>
  )
}

export default App
