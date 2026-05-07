# Badakhshan Lajaward E-Commerce Platform

A complete e-commerce platform for selling authentic Lapis Lazuli jewelry with separate customer and seller interfaces.

## Features

### 🛍️ Customer Panel
- **User Authentication**: Email-based registration and login
- **Product Browsing**: Browse all products by category
- **Shopping Cart**: Add/remove items and manage quantities
- **Order Placement**: Complete checkout with shipping information
- **Order History**: Track all orders and their status
- **Profile Management**: Update personal information

### 👨‍💼 Seller Panel
- **Product Management**: Add, edit, and delete products
- **Product Details**: 
  - Name (Persian & English)
  - Price and discounted price
  - Category selection
  - Product descriptions
  - Image URL
  - Stock status
  - Rating and badges
- **Inventory Control**: Mark products as in/out of stock
- **Real-time Updates**: Instantly update product information

### 🔐 Admin Features
- **Backward Compatible**: Old admin dashboard still works with password authentication
- **Token-Based Auth**: Supports JWT tokens for added security
- **Full Product Control**: Complete CRUD operations

## Project Structure

```
badakhshan-lajaward-ecommerce/
├── backend/
│   ├── models/
│   │   ├── Product.js      # Product schema
│   │   ├── User.js         # User schema
│   │   └── Order.js        # Order schema
│   ├── routes/
│   │   ├── auth.js         # Authentication endpoints
│   │   ├── products.js     # Product endpoints
│   │   ├── orders.js       # Order endpoints
│   │   └── admin.js        # Admin endpoints
│   ├── server.js           # Express server setup
│   ├── seed.js             # Database seeding
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth.jsx                 # Login/Register component
│   │   │   ├── CustomerDashboard.jsx    # Customer shop & orders
│   │   │   ├── SellerDashboard.jsx      # Product management
│   │   │   └── AdminDashboard.jsx       # Admin panel
│   │   ├── App.jsx         # Main routing
│   │   ├── main.jsx
│   │   └── index.css
│   ├── vite.config.js      # Vite configuration
│   └── package.json
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (already configured)

### Backend Setup

1. **Install dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Environment Variables** (already configured in `.env`)
   - `PORT=5000`
   - `MONGO_URI=` (your MongoDB connection string)
   - `ADMIN_PASSWORD=admin123`
   - `JWT_SECRET=` (your JWT secret)

3. **Seed the database** (optional - populates test products)
   ```bash
   npm run seed
   # or: node seed.js
   ```

4. **Start the server**
   ```bash
   npm start
   ```
   Server runs on `http://localhost:5000`

### Frontend Setup

1. **Install dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```
   App runs on `http://localhost:5173`

3. **API Requests** are automatically proxied to `http://localhost:5000` (see `vite.config.js`)

## API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - Login user
- `GET /profile` - Get user profile (requires token)
- `PUT /profile` - Update profile (requires token)

### Products (`/api/products`)
- `GET /` - Get all products
- `GET /:id` - Get single product
- `POST /` - Create product (requires token, seller/admin only)
- `PUT /:id` - Update product (requires token)
- `DELETE /:id` - Delete product (requires token)

### Orders (`/api/orders`)
- `POST /` - Create order (requires token)
- `GET /` - Get user's orders (requires token)
- `GET /:id` - Get single order (requires token)
- `PUT /:id/status` - Update order status (admin only)

### Admin (`/api/admin`)
- `POST /login` - Admin login with password
- `GET /products` - Get all products (admin token)
- `POST /products` - Create product (admin token)
- `PUT /products/:id` - Update product (admin token)
- `DELETE /products/:id` - Delete product (admin token)

## User Roles

- **Customer**: Can browse products, place orders, view order history
- **Seller**: Can manage their own products
- **Admin**: Full control, can use old password-based authentication or new token-based auth

## Authentication Flow

### Customer Registration & Login
1. User registers with email and password
2. Password is hashed with bcryptjs
3. JWT token is generated (valid for 7 days)
4. Token stored in localStorage
5. Token sent in Authorization header for protected routes

### Seller/Admin Authentication
1. New token-based system using JWT
2. Backward compatible with old password-based admin authentication

## Important Notes

### Adding Products
When adding a product as a seller:
1. All fields are required except `oldPrice`, `badgeFa`, `badgeEn`, and `imageUrl`
2. Image URL should be a complete URL (e.g., `https://example.com/image.jpg`)
3. Categories: 'women', 'men', 'sets', 'tasbih'

### Order Management
- Customers can only see their own orders
- Admins can view and update order status
- Order statuses: pending, confirmed, shipped, delivered, cancelled

### Security Considerations
- Change `JWT_SECRET` in production
- Use HTTPS in production
- Validate all user inputs on backend
- Use environment variables for sensitive data

## Common Commands

### Backend
```bash
npm start          # Start development server
npm run seed       # Seed database with products
```

### Frontend
```bash
npm run dev        # Start dev server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint
```

## Troubleshooting

### "Cannot find module" errors
```bash
# Reinstall node_modules
rm -rf node_modules package-lock.json
npm install
```

### CORS errors
- Ensure backend is running on port 5000
- Check `vite.config.js` proxy settings
- Verify API_URL in frontend matches backend

### Database connection errors
- Verify MongoDB URI in `.env`
- Check MongoDB cluster IP whitelist
- Ensure network access is enabled

### Port already in use
```bash
# Find and kill process on port 5000
lsof -ti :5000 | xargs kill -9

# Or use a different port
PORT=3000 npm start
```

## Testing Credentials

### Admin Login
- Password: `admin123` (old password-based system)

### Test Customer Account
- Email: `test@example.com`
- Password: `test123456`

## Future Enhancements

- [ ] Payment gateway integration (Stripe, PayPal)
- [ ] Email notifications
- [ ] Advanced product filtering and search
- [ ] Review and rating system
- [ ] Wishlist functionality
- [ ] Product image upload
- [ ] Analytics dashboard
- [ ] Multiple seller management
- [ ] Inventory tracking
- [ ] Shipping integration

## Support

For issues or questions, contact the development team or check the documentation.

---

**Last Updated**: May 2024
**Version**: 1.0.0
