const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'lajaward-secret-key-2025';

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/lajaward')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB connection error:', err.message));

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  role: { type: String, enum: ['customer', 'seller'], default: 'customer' },
  createdAt: { type: Date, default: Date.now }
});

const productSchema = new mongoose.Schema({
  nameEn: { type: String, required: true },
  nameFa: { type: String, required: true },
  descEn: String,
  descFa: String,
  price: { type: Number, required: true },
  oldPrice: Number,
  category: { type: String, enum: ['women', 'men', 'sets', 'tasbih'], default: 'women' },
  image: String,
  rating: { type: Number, default: 4 },
  badgeEn: String,
  badgeFa: String,
  stock: { type: Number, default: 1 },
  sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
});

const orderSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  items: [{
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    nameEn: String,
    nameFa: String,
    price: Number,
    qty: Number
  }],
  total: Number,
  status: { type: String, enum: ['pending', 'processing', 'shipped', 'delivered'], default: 'pending' },
  shippingAddress: {
    name: String,
    phone: String,
    address: String,
    city: String,
    country: String
  },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);
const Product = mongoose.model('Product', productSchema);
const Order = mongoose.model('Order', orderSchema);

const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token provided' });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

const sellerAuth = (req, res, next) => {
  auth(req, res, () => {
    if (req.user.role !== 'seller') {
      return res.status(403).json({ message: 'Seller access required' });
    }
    next();
  });
};

app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, name, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ email, password: hashedPassword, name, role: role || 'customer' });
    res.json({ message: 'User created', userId: user._id });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user._id, email: user.email, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get('/api/auth/me', auth, async (req, res) => {
  const user = await User.findById(req.user.id).select('-password');
  res.json(user);
});

app.get('/api/products', async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.json(products);
});

app.get('/api/products/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

app.post('/api/products', sellerAuth, async (req, res) => {
  try {
    const product = await Product.create({ ...req.body, sellerId: req.user.id });
    res.json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.put('/api/products/:id', sellerAuth, async (req, res) => {
  try {
    const product = await Product.findOneAndUpdate(
      { _id: req.params.id, sellerId: req.user.id },
      req.body,
      { new: true }
    );
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.delete('/api/products/:id', sellerAuth, async (req, res) => {
  try {
    const product = await Product.findOneAndDelete({ _id: req.params.id, sellerId: req.user.id });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.get('/api/orders', auth, async (req, res) => {
  const query = req.user.role === 'seller' ? {} : { customerId: req.user.id };
  const orders = await Order.find(query).populate('items.productId').sort({ createdAt: -1 });
  res.json(orders);
});

app.get('/api/orders/:id', auth, async (req, res) => {
  const order = await Order.findById(req.params.id).populate('items.productId');
  if (!order) return res.status(404).json({ message: 'Order not found' });
  if (order.customerId.toString() !== req.user.id && req.user.role !== 'seller') {
    return res.status(403).json({ message: 'Access denied' });
  }
  res.json(order);
});

app.post('/api/orders', auth, async (req, res) => {
  try {
    const { items, shippingAddress } = req.body;
    const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const order = await Order.create({
      customerId: req.user.id,
      items,
      total,
      shippingAddress
    });
    res.json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.put('/api/orders/:id/status', sellerAuth, async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));