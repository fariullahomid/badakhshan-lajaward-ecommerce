const STORAGE_KEYS = {
  USERS: 'lajaward_users',
  PRODUCTS: 'lajaward_products',
  ORDERS: 'lajaward_orders',
  CURRENT_USER: 'lajaward_current_user'
};

const DEFAULT_PRODUCTS = [
  { id: '1', nameFa: 'انگشتر لاجورد سلطنتی', nameEn: 'Royal Lapis Ring', category: 'women', price: 185, oldPrice: 220, rating: 5, badgeFa: 'پرفروش', badgeEn: 'BESTSELLER', descFa: 'انگشتر نقره با سنگ لاجورد درجه A', descEn: 'Sterling silver ring with Grade A lapis', stock: 5 },
  { id: '2', nameFa: 'گردنبند لاجورد افغان', nameEn: 'Afghan Lapis Necklace', category: 'women', price: 340, oldPrice: null, rating: 5, badgeFa: 'جدید', badgeEn: 'NEW', descFa: 'گردنبند طلا ۱۸ عیار با لاجورد', descEn: '18K gold necklace with lapis', stock: 3 },
  { id: '3', nameFa: 'دستبند لاجورد و نقره', nameEn: 'Lapis & Silver Bracelet', category: 'women', price: 145, oldPrice: 175, rating: 4, badgeFa: null, badgeEn: null, descFa: 'دستبند نقره با مهره‌های لاجورد', descEn: 'Silver bracelet with lapis beads', stock: 8 },
  { id: '4', nameFa: 'انگشتر مردانه لاجورد', nameEn: "Men's Lapis Ring", category: 'men', price: 210, oldPrice: null, rating: 5, badgeFa: 'پرفروش', badgeEn: 'BESTSELLER', descFa: 'انگشتر مردانه نقره', descEn: "Men's silver ring", stock: 6 },
  { id: '5', nameFa: 'تسبیح لاجورد ۳۳ مهره', nameEn: '33-Bead Lapis Tasbih', category: 'tasbih', price: 125, oldPrice: null, rating: 5, badgeFa: 'اصیل', badgeEn: 'AUTHENTIC', descFa: 'تسبیح ۳۳ مهره', descEn: '33-bead tasbih', stock: 10 },
  { id: '6', nameFa: 'ست گوشواره و گردنبند', nameEn: 'Earring & Necklace Set', category: 'sets', price: 450, oldPrice: 520, rating: 5, badgeFa: 'تخفیف', badgeEn: 'SALE', descFa: 'ست کامل', descEn: 'Complete set', stock: 2 },
  { id: '7', nameFa: 'اکسسوری دکمه سردست', nameEn: 'Lapis Cufflinks', category: 'men', price: 95, oldPrice: null, rating: 4, badgeFa: null, badgeEn: null, descFa: 'دکمه سردست', descEn: 'Cufflinks', stock: 12 },
  { id: '8', nameFa: 'تسبیح ۹۹ مهره لاجورد', nameEn: '99-Bead Lapis Tasbih', category: 'tasbih', price: 280, oldPrice: 320, rating: 5, badgeFa: 'مجلل', badgeEn: 'LUXURY', descFa: 'تسبیح ۹۹ مهره', descEn: '99-bead tasbih', stock: 4 },
  { id: '9', nameFa: 'انگشتر طلا و لاجورد', nameEn: 'Gold & Lapis Ring', category: 'women', price: 395, oldPrice: null, rating: 5, badgeFa: 'لوکس', badgeEn: 'LUXURY', descFa: 'انگشتر طلا', descEn: 'Gold ring', stock: 2 },
  { id: '10', nameFa: 'ست تسبیح و انگشتر', nameEn: 'Tasbih & Ring Set', category: 'sets', price: 320, oldPrice: 380, rating: 4, badgeFa: 'هدایا', badgeEn: 'GIFT', descFa: 'ست هدیه', descEn: 'Gift set', stock: 5 },
  { id: '11', nameFa: 'گوشواره لاجورد اشکی', nameEn: 'Teardrop Lapis Earrings', category: 'women', price: 160, oldPrice: null, rating: 4, badgeFa: null, badgeEn: null, descFa: 'گوشواره', descEn: 'Earrings', stock: 7 },
  { id: '12', nameFa: 'تسبیح تزئینی ۶۶ مهره', nameEn: '66-Bead Decorative Tasbih', category: 'tasbih', price: 195, oldPrice: null, rating: 5, badgeFa: null, badgeEn: null, descFa: 'تسبیح', descEn: 'Tasbih', stock: 6 }
];

function initStore() {
  if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(DEFAULT_PRODUCTS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    const defaultSeller = {
      id: 'seller_1',
      email: 'seller@lajaward.com',
      password: 'seller123',
      name: 'فروشنده',
      role: 'seller'
    };
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([defaultSeller]));
  }
  if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify([]));
  }
}

initStore();

export const store = {
  getProducts: () => JSON.parse(localStorage.getItem(STORAGE_KEYS.PRODUCTS) || '[]'),
  
  addProduct: (product) => {
    const products = store.getProducts();
    product.id = Date.now().toString();
    products.push(product);
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    return product;
  },
  
  updateProduct: (id, data) => {
    const products = store.getProducts();
    const index = products.findIndex(p => p.id === id);
    if (index !== -1) {
      products[index] = { ...products[index], ...data };
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    }
    return products[index];
  },
  
  deleteProduct: (id) => {
    const products = store.getProducts().filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  },

  getUsers: () => JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]'),
  
  registerUser: (userData) => {
    const users = store.getUsers();
    if (users.find(u => u.email === userData.email)) {
      throw new Error('Email already exists');
    }
    userData.id = Date.now().toString();
    userData.role = userData.role || 'customer';
    users.push(userData);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    return userData;
  },
  
  loginUser: (email, password) => {
    const users = store.getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) throw new Error('Invalid credentials');
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    return user;
  },
  
  logoutUser: () => {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  },
  
  getCurrentUser: () => {
    const user = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return user ? JSON.parse(user) : null;
  },

  getOrders: () => JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]'),
  
  createOrder: (orderData) => {
    const orders = store.getOrders();
    orderData.id = Date.now().toString();
    orderData.status = 'pending';
    orderData.createdAt = new Date().toISOString();
    orders.push(orderData);
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    return orderData;
  },
  
  updateOrderStatus: (id, status) => {
    const orders = store.getOrders();
    const index = orders.findIndex(o => o.id === id);
    if (index !== -1) {
      orders[index].status = status;
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    }
    return orders[index];
  }
};

export default store;