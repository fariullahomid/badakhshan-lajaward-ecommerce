# Quick Start Guide

## Summary of What's Been Implemented

Your e-commerce platform is now complete with all the features you requested:

### ✅ Seller Panel
- Add new products with name (Persian & English), price, old price, category
- Upload product specifications and descriptions
- Add product images (via URL)
- Mark products as in/out of stock
- Edit any product at any time
- Delete products
- Real-time product management

### ✅ Customer Panel
- Register with email
- Login with email
- Browse all products organized by category
- Search products
- Add to cart and manage quantities
- Place orders with shipping information
- View order history and status
- Update profile information

### ✅ Admin/Seller Features
- Multiple role support (customer, seller, admin)
- JWT token-based authentication
- Backward compatible with old password-based admin access
- Email-based user authentication

---

## How to Run

### 1. **Backend Setup & Start**

```bash
cd backend

# Install dependencies (if not already done)
npm install

# Seed database with sample products (optional)
npm run seed

# Start the server
npm start
```

✅ Backend running on: `http://localhost:5000`

### 2. **Frontend Setup & Start** (in a new terminal)

```bash
cd frontend

# Install dependencies (if not already done)
npm install

# Start development server
npm run dev
```

✅ Frontend running on: `http://localhost:5173`

---

## How to Use

### As a Seller/Admin:

1. **First Time Setup**:
   - Go to `http://localhost:5173/register`
   - Create account with your email (e.g., `seller@example.com`)
   - Your account role defaults to 'customer'
   - **Important**: Change your role to 'seller' in the database or contact admin

2. **Once You Have Seller Access**:
   - Go to `/seller` path
   - You'll see the Seller Dashboard
   - Add products using the form on the left:
     - Persian & English names
     - Category (women, men, sets, tasbih)
     - Price and old price
     - Description
     - Product image URL
     - Badge/label
   - All products appear in the table below
   - Click ✏️ to edit, 🗑️ to delete

### As a Customer:

1. **Register/Login**:
   - Go to `http://localhost:5173/auth`
   - Create account or login with existing email
   - Account role is 'customer' by default

2. **Shop**:
   - View all products
   - Click "Add to Cart"
   - Manage cart items

3. **Checkout**:
   - Enter shipping address and phone
   - Add order notes if needed
   - Click "Place Order"

4. **View Orders**:
   - Click "Orders" tab
   - See order history and status

---

## Default Test Credentials

### Customer Account (Create Your Own)
- Register at `/register` with any email/password

### Admin (Old System)
- Path: `/admin` (old interface)
- Password: `admin123`

---

## Project Files Created/Modified

### Backend Files:
- `routes/auth.js` - User registration, login, profile
- `routes/products.js` - Product CRUD with token auth
- `routes/orders.js` - Order creation and tracking
- `routes/admin.js` - Backward compatible admin endpoints
- `models/User.js` - User schema (email, password, role)
- `models/Order.js` - Order schema (items, status, shipping)
- `server.js` - Express setup with MongoDB and all routes

### Frontend Components:
- `Auth.jsx` - Login/Register UI
- `CustomerDashboard.jsx` - Shop, cart, orders, profile
- `SellerDashboard.jsx` - Product management panel
- `App.jsx` - Routing and authentication flow

### Configuration:
- `.env` - Added JWT_SECRET
- `package.json` - Added axios, bcryptjs, jsonwebtoken, cors
- `vite.config.js` - Already configured with API proxy

---

## Database Structure

### Products Collection
```javascript
{
  nameFa: String,
  nameEn: String,
  category: 'women' | 'men' | 'sets' | 'tasbih',
  price: Number,
  oldPrice: Number (optional),
  rating: Number,
  badgeFa: String (optional),
  badgeEn: String (optional),
  descFa: String,
  descEn: String,
  imageUrl: String (optional),
  inStock: Boolean
}
```

### Users Collection
```javascript
{
  email: String (unique),
  password: String (hashed),
  fullName: String,
  phone: String,
  address: String,
  role: 'customer' | 'seller' | 'admin',
  createdAt: Date
}
```

### Orders Collection
```javascript
{
  customerId: ObjectId (ref: User),
  items: [{
    productId: ObjectId,
    productName: String,
    price: Number,
    quantity: Number
  }],
  totalPrice: Number,
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled',
  shippingAddress: String,
  shippingPhone: String,
  notes: String,
  createdAt: Date
}
```

---

## Key Features by Role

### Customer
- ✅ Register with email
- ✅ Login
- ✅ Browse products by category
- ✅ Search products
- ✅ Add to cart
- ✅ Place orders
- ✅ View order history
- ✅ Update profile

### Seller
- ✅ Add products (all fields including images, specs, price)
- ✅ Edit products
- ✅ Delete products
- ✅ Manage product status (in/out of stock)
- ✅ Add product badges and descriptions
- ✅ Instant updates reflected on customer side

### Admin
- ✅ All seller features
- ✅ View all orders
- ✅ Update order status
- ✅ Backward compatible password-based login

---

## Next Steps (Optional Enhancements)

1. **Payment Integration**: Add Stripe or PayPal
2. **Email Notifications**: Send order confirmations
3. **Image Upload**: Instead of URLs, upload images directly
4. **Reviews**: Allow customers to review products
5. **Analytics**: Dashboard showing sales data
6. **Multi-seller**: Support multiple sellers with their own stores
7. **Wishlist**: Save favorite products

---

## Troubleshooting

### "Module not found" error
```bash
npm install
```

### Backend not connecting to frontend
- Make sure backend is running on port 5000
- Check vite.config.js proxy settings
- Clear browser cache and restart

### Products not showing
- Check backend is running: `npm start` in /backend
- Verify MongoDB connection (check .env)
- Run seed script: `npm run seed`

### Can't login
- Make sure backend is running
- Check your email/password are correct
- Try registering a new account

---

## Contact & Support

If you encounter any issues:
1. Check that both backend and frontend are running
2. Verify MongoDB connection
3. Check browser console for errors (F12)
4. Check terminal output for server errors

---

**Your e-commerce platform is ready to use!** 🚀

Start by running both the backend and frontend, then visit `http://localhost:5173` to get started.
