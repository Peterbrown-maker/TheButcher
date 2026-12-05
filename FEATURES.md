# The Butcher – Monate Corner – Full Ordering System

A complete front-end ordering website for The Butcher restaurant with user authentication, shopping cart, checkout, and order tracking.

## ✨ Features Added

### 1. **User Authentication**
- Sign up with name, email, phone, and password
- Login functionality
- Secure logout
- Persistent user sessions (localStorage)
- User profile page

### 2. **Shopping Cart**
- Add items to cart directly from menu
- Floating cart button with item counter
- Slide-out cart drawer
- Adjust quantities (increase/decrease)
- Remove items from cart
- Real-time total calculation
- Persistent cart (localStorage)

### 3. **Checkout Process**
- Order type selection (Collection or Dine-in)
- Scheduled time selection (ASAP or specific times)
- Special requests/notes
- Payment method selection (Cash or Card)
- Order summary with itemized list
- Pre-filled customer information

### 4. **Order Tracking**
- Real-time order status updates
- Status progression: Pending → Confirmed → Preparing → Ready → Completed
- Visual progress indicator
- Order details display
- Automatic order status simulation

### 5. **Account Management**
- View complete order history
- Reorder functionality (view previous orders)
- Personal information display
- Logout functionality

### 6. **User Interface**
- Responsive design (mobile, tablet, desktop)
- Modern styling with Tailwind CSS
- Smooth animations with Framer Motion
- Login/logout buttons in header
- User greeting in navigation

## 🏗️ Architecture

### Context Providers
- **AuthProvider** (`src/context/auth.tsx`) - Manages user authentication state
- **CartProvider** (`src/context/cart.tsx`) - Manages shopping cart state
- **OrdersProvider** (`src/context/orders.tsx`) - Manages orders and order history

### Pages
- **Menu App** (`src/App.tsx`) - Main menu browsing interface
- **Login** (`src/pages/Login.tsx`) - Authentication page
- **Checkout** (`src/pages/Checkout.tsx`) - Order placement
- **OrderStatus** (`src/pages/OrderStatus.tsx`) - Order tracking
- **Account** (`src/pages/Account.tsx`) - User profile & history

### Components
- **CartDrawer** (`src/components/CartDrawer.tsx`) - Slide-out shopping cart
- **QuantityControl** (`src/components/QuantityControl.tsx`) - Item quantity adjuster
- **RequireAuth** (`src/components/RequireAuth.tsx`) - Protected route wrapper

## 📦 Data Persistence

All data is stored in browser's localStorage:
- **butcher_user** - Current logged-in user
- **butcher_users** - All registered users database
- **butcher_cart** - Shopping cart items
- **butcher_orders** - All orders

**Note:** This is a demo/prototype. In production, replace with actual backend API.

## 🚀 Getting Started

### Installation

```bash
npm install
```

Install the new dependencies (or run this if you haven't already):
```bash
npm install react-router-dom @hookform/resolvers react-hook-form zod sonner @tanstack/react-query vaul class-variance-authority cmdk clsx tailwind-merge tailwindcss-animate --legacy-peer-deps
```

### Development

```bash
npm run dev
```

The app will start at `http://localhost:5173`

### Build

```bash
npm run build
```

## 🧪 Testing the System

### Demo Account
You can create an account with any email/password, or test with:
- **Email:** test@example.com
- **Password:** test123

### Order Flow
1. Browse the menu
2. Click "+" button on items to add to cart
3. Click cart button to open drawer
4. Click "Proceed to Checkout"
5. Log in or sign up
6. Fill in order details (type, timing, payment, notes)
7. Place order
8. View order status (auto-progresses every 5 seconds)
9. Access order history from account page

## 🗂️ File Structure

```
src/
├── App.tsx                 # Main app with routing
├── App.css                # Global styles
├── index.css              # Tailwind & base styles
├── main.tsx               # Entry point
├── data/
│   └── menu.ts           # Menu data
├── context/
│   ├── auth.tsx          # Auth provider
│   ├── cart.tsx          # Cart provider
│   └── orders.tsx        # Orders provider
├── components/
│   ├── CartDrawer.tsx    # Shopping cart UI
│   ├── CartDrawer.css    # Cart styles
│   ├── QuantityControl.tsx
│   └── RequireAuth.tsx   # Auth guard
└── pages/
    ├── Login.tsx         # Auth page
    ├── Checkout.tsx      # Order placement
    ├── OrderStatus.tsx   # Order tracking
    └── Account.tsx       # User profile
```

## 🔄 Workflow

```
Menu Browsing
    ↓
Add to Cart (multiple items)
    ↓
View Cart Drawer
    ↓
Proceed to Checkout
    ↓
Login / Sign Up (if not logged in)
    ↓
Fill Order Details
    ↓
Place Order
    ↓
View Order Status (with live updates)
    ↓
Access Order History from Account
```

## 🎨 Styling

- **Framework:** Tailwind CSS
- **Colors:** Orange primary (#ff984f), charcoal (#202020)
- **Fonts:** DM Sans (body), Barlow Condensed (display)
- **Animations:** Framer Motion for smooth transitions

## 🔐 Security Notes

- Passwords are only hashed with btoa (base64) for demo purposes
- Use proper password hashing (bcrypt) in production
- All data stored in localStorage (not secure for production)
- Implement proper backend authentication
- Use HTTPS in production
- Implement proper session management

## 🔮 Future Enhancements

- Backend API integration
- Real payment processing
- Email confirmations
- SMS notifications
- Real-time order tracking with sockets
- Admin dashboard
- Inventory management
- Analytics and reporting
- Multiple restaurant locations
- Delivery tracking
- Push notifications

## 📝 Notes

- Order status automatically progresses every 5 seconds (demo feature)
- No actual payments are processed
- All data stored locally (clears on browser data clear)
- Responsive design works on all screen sizes
- Fully accessible with keyboard navigation

## 📄 License

Built for The Butcher – Monate Corner
