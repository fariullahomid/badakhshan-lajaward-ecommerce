import { useState, useEffect, useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import './App.css'
import AdminDashboard from './components/AdminDashboard'
import Auth from './components/Auth'
import Checkout from './components/Checkout'
import { motion, AnimatePresence } from 'framer-motion'
import { apiFetchProducts } from './api/client'


const gems = [
  { id: 'lapis', name: 'Lapis Lazuli', nameFa: 'لاجورد', color: '#1E3A6E', icon: '💎' },
  { id: 'ruby', name: 'Ruby', nameFa: 'یاقوت', color: '#8B0000', icon: '🔴' },
  { id: 'emerald', name: 'Emerald', nameFa: 'زمرد', color: '#50C878', icon: '🟢' },
  { id: 'tourmaline', name: 'Tourmaline', nameFa: 'تورمالین', color: '#FF69B4', icon: '🔮' },
]

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

function AppContent() {
  const { user } = useAuth()
  const location = useLocation()
  const [lang, setLang] = useState('fa')
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [modalProduct, setModalProduct] = useState(null)
  const [activeFilter, setActiveFilter] = useState('all')
  const [activeTab, setActiveTab] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [authModal, setAuthModal] = useState({ open: false, role: 'customer' })
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [products, setProducts] = useState([])
  const [productsLoading, setProductsLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        setProductsLoading(true)
        const list = await apiFetchProducts()
        // normalize backend response: { _id, ... } -> { id, ... }
        if (cancelled) return
        setProducts(
          Array.isArray(list)
            ? list.map((p) => ({ id: p._id, ...p }))
            : []
        )
      } catch {
        if (!cancelled) setProducts([])
      } finally {
        if (!cancelled) setProductsLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const t = (fa, en) => lang === 'en' ? en : fa
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  const addToCart = (product) => {
    setCart(prev => {
      const exist = prev.find(i => i.id === product.id)
      if (exist) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { ...product, qty: 1 }]
    })
    setCartOpen(true)
  }

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id))
  const updateQty = (id, delta) => setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i))

  const filteredProducts = useMemo(() => {
    let list = products
    if (activeFilter !== 'all') list = list.filter(p => p.category === activeFilter)
    return list
  }, [activeFilter, products])

  const cartTotal = useMemo(() => cart.reduce((s, i) => s + i.price * i.qty, 0), [cart])
  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart])

  const handleCheckout = () => {
    if (!user) { setAuthModal({ open: true, role: 'customer' }); return }
    setCheckoutOpen(true)
  }

  const handleCheckoutComplete = () => {
    setCheckoutOpen(false)
    setCart([])
    setCartOpen(false)
  }

  if (location.pathname.startsWith('/seller')) {
    if (!user || user.role !== 'seller') {
      return (
        <div className="locked-screen">
          <div className="locked-content">
            <h1>Lajaward</h1>
            <p>{t('فروشگاه لوکس لاجورد بدخشان', 'Badakhshan Lapis Luxury')}</p>
            <p className=" locked-sub">{t('دسترسیRestricted فقط برای فروشندگان', 'Seller Access Only')}</p>
            <button className="btn-gold" onClick={() => setAuthModal({ open: true, role: 'seller' })}>
              {t('ورود فروشنده', 'Seller Login')}
            </button>
          </div>
        </div>
      )
    }
    return <AdminDashboard />
  }

  return (
    <div className={`app ${lang}`}>
      <AnimatePresence>
        {cartOpen && <div className="cart-overlay" onClick={() => setCartOpen(false)} />}
      </AnimatePresence>
      
      {/* Navigation */}
      <nav className={`navbar ${menuOpen ? 'menu-open' : ''}`}>
        <div className="nav-container">
          <div className="nav-brand" onClick={() => scrollTo('home')}>
            <span className="brand-en">LAJAWARD</span>
            <span className="brand-fa">{t('لاجورد', 'Lajaward')}</span>
          </div>
          
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a onClick={() => { scrollTo('home'); setMenuOpen(false) }}>{t('خانه', 'Home')}</a>
            <a onClick={() => { scrollTo('collections'); setMenuOpen(false) }}>{t('مجموعه‌ها', 'Collections')}</a>
            <a onClick={() => { scrollTo('products'); setMenuOpen(false) }}>{t('محصولات', 'Shop')}</a>
            <a onClick={() => { scrollTo('about'); setMenuOpen(false) }}>{t('درباره ما', 'About')}</a>
            <a onClick={() => { scrollTo('contact'); setMenuOpen(false) }}>{t('تماس', 'Contact')}</a>
          </div>

          <div className="nav-actions">
            <button className="lang-btn" onClick={() => setLang(l => l === 'fa' ? 'en' : 'fa')}>
              {lang === 'fa' ? 'EN' : 'FA'}
            </button>
            {!user ? (
              <button className="login-btn" onClick={() => setAuthModal({ open: true, role: 'customer' })}>
                {t('ورود', 'Login')}
              </button>
            ) : (
              <span className="user-name">{user.name}</span>
            )}
            <button className="cart-btn" onClick={() => setCartOpen(true)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
            </button>
            <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-bg">
          <div className="hero-gradient"></div>
          <div className="hero-particles">
            {[...Array(20)].map((_, i) => (
              <div key={i} className="particle" style={{ 
                left: Math.random() * 100 + '%', 
                top: Math.random() * 100 + '%',
                animationDelay: Math.random() * 5 + 's',
                width: Math.random() * 4 + 2 + 'px',
                height: Math.random() * 4 + 2 + 'px'
              }}></div>
            ))}
          </div>
        </div>
        
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="hero-badge">
            <span className="badge-dot"></span>
            <span>{t('✨ افغانستان · بدخشان', '✨ Badakhshan · Afghanistan')}</span>
          </div>
          
          <h1 className="hero-title">
            <span>{t('لاجورد بدخشان', 'Badakhshan')}</span>
            <span className="accent">{t('لajoazard', 'Lapis')}</span>
          </h1>
          
          <p className="hero-desc">
            {t('سنگ‌های قیمتی اصیل از معادن کهن بدخشان. دست‌ساز با عشق و هنر.', 
              'Authentic gems from ancient Badakhshan mines. Handcrafted with love & art.')}
          </p>
          
          <div className="hero-btns">
            <button className="btn-primary" onClick={() => scrollTo('products')}>
              {t('مشاهده محصولات', 'Explore Collection')}
            </button>
            <button className="btn-outline" onClick={() => scrollTo('about')}>
              {t('داستان ما', 'Our Story')}
            </button>
          </div>
        </motion.div>

        <div className="hero-scroll" onClick={() => scrollTo('collections')}>
          <span>{t('اسکرول کنید', 'Scroll')}</span>
          <div className="scroll-line"></div>
        </div>
      </section>

      {/* Features Bar */}
      <div className="features-bar">
        <div className="features-grid">
          <div className="feature-item">
            <span className="feature-icon">💎</span>
            <div><strong>{t('گواهی اصالت', 'Authenticity')}</strong><small>{t('تضمین شده', 'Guaranteed')}</small></div>
          </div>
          <div className="feature-item">
            <span className="feature-icon">✈️</span>
            <div><strong>{t('ارسال جهانی', 'Worldwide')}</strong><small>{t('رایگان + بیمه', 'Free + Insured')}</small></div>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🎁</span>
            <div><strong>{t('بسته‌بندی لوکس', 'Luxury Gift')}</strong><small>{t('آماده هدیه', 'Ready to Gift')}</small></div>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🔄</span>
            <div><strong>{t('گارانتی ۳۰ روزه', '30-Day')}</strong><small>{t('برگشت وجه', 'Money Back')}</small></div>
          </div>
        </div>
      </div>

      {/* Collections */}
      <section id="collections" className="collections-section">
        <div className="section-header">
          <span className="section-label">{t('مجموعه‌های ما', 'Our Collections')}</span>
          <h2>{t('کشف دنیای لاجورد', 'Discover the World of Lapis')}</h2>
        </div>

        <div className="collections-grid">
          {gems.map((gem, i) => (
            <motion.div 
              key={gem.id}
              className="collection-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="collection-gem" style={{ background: `radial-gradient(circle at 30% 30%, ${gem.color}40, ${gem.color})` }}>
                <span className="gem-icon">{gem.icon}</span>
              </div>
              <h3>{lang === 'fa' ? gem.nameFa : gem.name}</h3>
              <p>{t(`${gem.name} های لوکس و اصیل از بدخشان`, `Luxury ${gem.name} from Badakhshan`)}</p>
              <button className="collection-btn" onClick={() => { setActiveFilter(gem.id); scrollTo('products') }}>
                {t('مشاهده', 'View')}
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="products" className="products-section">
        <div className="section-header">
          <span className="section-label">{t('محصولات ویژه', 'Featured Products')}</span>
          <h2>{t('آخرین آثار هنری', 'Latest Masterpieces')}</h2>
        </div>

        <div className="filter-bar">
          <button className={activeFilter === 'all' ? 'active' : ''} onClick={() => setActiveFilter('all')}>
            {t('همه', 'All')}
          </button>
          <button className={activeFilter === 'women' ? 'active' : ''} onClick={() => setActiveFilter('women')}>
            {t('زنانه', 'Women')}
          </button>
          <button className={activeFilter === 'men' ? 'active' : ''} onClick={() => setActiveFilter('men')}>
            {t('مردانه', 'Men')}
          </button>
          <button className={activeFilter === 'tasbih' ? 'active' : ''} onClick={() => setActiveFilter('tasbih')}>
            {t('تسبیح', 'Tasbih')}
          </button>
          <button className={activeFilter === 'sets' ? 'active' : ''} onClick={() => setActiveFilter('sets')}>
            {t('ست‌ها', 'Sets')}
          </button>
        </div>

        <div className="products-grid">
          {productsLoading ? (
            <div className="products-loading">Loading...</div>
          ) : (
            filteredProducts.map((product, i) => (
            <motion.div 
              key={product.id}
              className="product-card"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
            >
              <div className="product-image">
                <div className="product-gem">
                  <div className="gem-shape"></div>
                </div>
                {product.badgeFa && <span className="product-badge">{lang === 'fa' ? product.badgeFa : product.badgeEn}</span>}
                <div className="product-actions">
                  <button onClick={() => { setModalProduct(product); setModalOpen(true) }}>👁</button>
                  <button onClick={() => addToCart(product)}>🛒</button>
                </div>
              </div>
              <div className="product-info">
                <h4>{lang === 'fa' ? product.nameFa : product.nameEn}</h4>
                <p>{lang === 'fa' ? product.descFa : product.descEn}</p>
                <div className="product-price">
                  <span className="price">${product.price}</span>
                  {product.oldPrice && <span className="old-price">${product.oldPrice}</span>}
                </div>
                <div className="product-rating">{'★'.repeat(product.rating)}{'☆'.repeat(5 - product.rating)}</div>
              </div>
            </motion.div>
            ))
          )}
        </div>
      </section>

      {/* About */}
      <section id="about" className="about-section">
        <div className="about-grid">
          <div className="about-visual">
            <div className="about-image">
              <div className="about-gem-large"></div>
            </div>
          </div>
          <div className="about-content">
            <span className="section-label">{t('میراث ما', 'Our Heritage')}</span>
            <h2>{t('هنر ۶۰۰۰ ساله', '6000 Years of Art')}</h2>
            <p>
              {t('لاجورد بدخشان از معادن کهن سار-ای-سنگ در ارتفاع ۵۰۰۰ متری کوه‌های پامیر استخراج می‌شود. هر قطعه یک的故事 داستان است.', 
                'Badakhshan lapis is extracted from ancient Sar-e-Sang mines at 5,000m altitude in the Pamir mountains. Each piece tells a story.')}
            </p>
            <p>
              {t('هنرمندان ما با دستان هنرمند خود، هر سنگ را به یک اثر هنری لوکس تبدیل می‌کنند.', 
                'Our artisans transform each stone into a luxury artwork with their skilled hands.')}
            </p>
            <div className="about-stats">
              <div className="stat"><strong>6000+</strong><span>{t('سال تاریخ', 'Years')}</span></div>
              <div className="stat"><strong>100%</strong><span>{t('اصیل', 'Authentic')}</span></div>
              <div className="stat"><strong>500+</strong><span>{t('مشتری', 'Customers')}</span></div>
              <div className="stat"><strong>50+</strong><span>{t('طراحی', 'Designs')}</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="section-header">
          <span className="section-label">{t('نظرات مشتریان', 'Testimonials')}</span>
          <h2>{t('آنچه مشتریان می‌گویند', 'What Our Customers Say')}</h2>
        </div>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="testimonial-stars">★★★★★</div>
            <p>"{t('انگشتر لاجوردی که سفارش دادم واقعاً خیره‌کننده بود. کیفیت ساخت عالی و رنگ عمیق سنگ.', 
              'The lapis ring I ordered was absolutely stunning. Excellent craftsmanship and deep stone color.')}"</p>
            <div className="testimonial-author">
              <div className="author-avatar">SC</div>
              <div><strong>Sarah Chen</strong><span>Dubai, UAE</span></div>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="testimonial-stars">★★★★★</div>
            <p>"{t('تسبیح را به عنوان هدیه برای پدرم خریدم. بسیار زیبا و اصیل.', 
              'Bought tasbih as a gift for my father. Very beautiful and authentic.')}"</p>
            <div className="testimonial-author">
              <div className="author-avatar">AR</div>
              <div><strong>Ahmad R.</strong><span>Tehran, Iran</span></div>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="testimonial-stars">★★★★★</div>
            <p>"{t('گردنبند بسیار لوکس. بسته‌بندی عالی و با کیفیت.', 
              'Very luxury necklace. Excellent packaging and quality.')}"</p>
            <div className="testimonial-author">
              <div className="author-avatar">LM</div>
              <div><strong>Layla M.</strong><span>London, UK</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact/Newsletter */}
      <section id="contact" className="newsletter-section">
        <div className="newsletter-content">
          <h2>{t('به خانواده لاجورد بپیوندید', 'Join the Lajaward Family')}</h2>
          <p>{t('برای news‌های اختصاصی و تخفیفات ویژه مشترک شوید.', 
            'Subscribe for exclusive news and special discounts.')}</p>
          <form className="newsletter-form" onSubmit={e => e.preventDefault()}>
            <input type="email" placeholder={t('ایمیل شما...', 'Your email...')} />
            <button type="submit">{t('عضویت', 'Subscribe')}</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>LAJAWARD</h3>
            <p>{t('لاجورد اصیل بدخشان. هنر دست‌ساز.', 'Authentic Badakhshan Lapis. Handcrafted Art.')}</p>
            <div className="footer-social">
              <a>📷</a><a>🐦</a><a>📘</a>
            </div>
          </div>
          <div className="footer-links">
            <h4>{t('فروشگاه', 'Shop')}</h4>
            <a>{t('زیورآلات زنانه', 'Women Jewelry')}</a>
            <a>{t('زیورآلات مردانه', 'Men Jewelry')}</a>
            <a>{t('تسبیح', 'Tasbih')}</a>
            <a>{t('محصولات جدید', 'New Arrivals')}</a>
          </div>
          <div className="footer-links">
            <h4>{t('اطلاعات', 'Info')}</h4>
            <a>{t('درباره ما', 'About Us')}</a>
            <a>{t('گواهی اصالت', 'Authenticity')}</a>
            <a>{t('سوالات متداول', 'FAQ')}</a>
            <a>{t('تماس با ما', 'Contact')}</a>
          </div>
          <div className="footer-links">
            <h4>{t('پشتیبانی', 'Support')}</h4>
            <a>{t('رهگیری سفارش', 'Track Order')}</a>
            <a>{t('سیاست بازگشت', 'Return Policy')}</a>
            <a>{t('شرایط و قوانین', 'Terms')}</a>
            <a>{t('حریم خصوصی', 'Privacy')}</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Lajaward. {t('تمام حقوق محفوظ است.', 'All rights reserved.')}</p>
          <p>Made with 💙 {t('برای بدخشان', 'for Badakhshan')}</p>
        </div>
      </footer>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div 
            className="cart-sidebar"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25 }}
          >
            <div className="cart-header">
              <h3>{t('سبد خرید', 'Shopping Cart')}</h3>
              <button onClick={() => setCartOpen(false)}>✕</button>
            </div>
            <div className="cart-items">
              {cart.length === 0 ? (
                <div className="cart-empty">
                  <p>{t('سبد خالی است', 'Your cart is empty')}</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="cart-item">
                    <div className="cart-item-image"><div className="mini-gem"></div></div>
                    <div className="cart-item-info">
                      <h4>{lang === 'fa' ? item.nameFa : item.nameEn}</h4>
                      <span>${item.price} × {item.qty}</span>
                    </div>
                    <button onClick={() => removeFromCart(item.id)}>🗑</button>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="cart-footer">
                <div className="cart-total">
                  <span>{t('مجموع', 'Total')}</span>
                  <span className="total-price">${cartTotal}</span>
                </div>
                <button className="checkout-btn" onClick={handleCheckout}>
                  {t('ادامه خرید', 'Checkout')}
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && modalProduct && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
          >
            <motion.div 
              className="modal-content"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={e => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setModalOpen(false)}>✕</button>
              <div className="modal-image">
                <div className="modal-gem"></div>
              </div>
              <div className="modal-details">
                <span className="modal-category">{t('زیورآلات لاجورد', 'Lapis Jewelry')}</span>
                <h3>{lang === 'fa' ? modalProduct.nameFa : modalProduct.nameEn}</h3>
                <p>{lang === 'fa' ? modalProduct.descFa : modalProduct.descEn}</p>
                <div className="modal-price">
                  <span className="current">${modalProduct.price}</span>
                  {modalProduct.oldPrice && <span className="old">${modalProduct.oldPrice}</span>}
                </div>
                <div className="modal-rating">{'★'.repeat(modalProduct.rating)}{'☆'.repeat(5 - modalProduct.rating)}</div>
                <button className="modal-add" onClick={() => { addToCart(modalProduct); setModalOpen(false) }}>
                  {t('افزودن به سبد', 'Add to Cart')}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Auth Modal */}
      {authModal.open && (
        <Auth 
          role={authModal.role} 
          onClose={() => setAuthModal({ open: false, role: 'customer' })} 
        />
      )}

      {/* Checkout Modal */}
      <AnimatePresence>
        {checkoutOpen && (
          <Checkout 
            cart={cart} 
            cartTotal={cartTotal} 
            onClose={() => setCheckoutOpen(false)} 
            onComplete={handleCheckoutComplete} 
          />
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
