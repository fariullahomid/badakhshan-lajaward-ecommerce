const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const jwt = require('jsonwebtoken');

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
const SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Admin login (for backward compatibility with existing AdminDashboard)
router.post('/login', (req, res) => {
  const { password } = req.body;
  if (password === ADMIN_PASSWORD) {
    const token = jwt.sign({ role: 'admin' }, SECRET, { expiresIn: '24h' });
    res.json({ success: true, token });
  } else {
    res.status(401).json({ success: false, message: 'Invalid password' });
  }
});

// Middleware for admin token verification
const verifyAdminToken = (req, res, next) => {
  const token = req.headers['x-admin-password'] || req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ success: false, message: 'No token' });
  try {
    const decoded = jwt.verify(token, SECRET);
    if (decoded.role !== 'admin') throw new Error('Not admin');
    next();
  } catch {
    // Fallback to password check for backward compatibility
    if (token === ADMIN_PASSWORD) {
      next();
    } else {
      res.status(401).json({ success: false, message: 'Invalid token' });
    }
  }
};

// Get all products (with admin token)
router.get('/products', verifyAdminToken, async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Create product
router.post('/products', verifyAdminToken, async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// Update product
router.put('/products/:id', verifyAdminToken, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// Delete product
router.delete('/products/:id', verifyAdminToken, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

module.exports = router;
