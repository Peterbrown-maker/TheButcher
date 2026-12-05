# Quick Start Guide - The Butcher Ordering System

## 🎯 What Was Added

Your website has been transformed from a simple menu browser into a **complete online ordering system** with:

✅ **Shopping Cart** - Add items, view cart, adjust quantities  
✅ **User Accounts** - Sign up, login, logout  
✅ **Checkout** - Place orders with order type, timing, and payment options  
✅ **Order Tracking** - Real-time status updates (Pending → Preparing → Ready → Completed)  
✅ **Account Management** - View order history and user profile  

---

## 📦 Installation & Setup

### Step 1: Install Dependencies

```bash
cd "C:\Users\LENOVO\Downloads\project-bolt-sb1-jrvy6p8s\project"
npm install
```

**If you get peer dependency warnings, run:**
```bash
npm install --legacy-peer-deps
```

### Step 2: Start Development Server

```bash
npm run dev
```

The app will run at: **http://localhost:5173**

---

## 🧪 Testing the Full Flow

### **1. Browse & Add to Cart**
- Open the website
- Click on a menu category
- Hover over an item and click the **"+"** button to add to cart
- Add multiple items

### **2. Open Cart & Review**
- Click the **Shopping Cart** button (bottom right)
- Adjust quantities with +/- buttons
- Remove items with trash icon
- See real-time total

### **3. Checkout**
- Click "Proceed to Checkout" button
- You'll be redirected to login if not authenticated

### **4. Create Account (or Use Demo)**
**Option A: Create Your Own Account**
- Click "Sign Up"
- Fill in name, email, phone, password
- Click "Create Account"

**Option B: Use Demo Account**
- Click "Log In"
- Email: `test@example.com`
- Password: `test123`

### **5. Place Order**
- Choose **Order Type**: Collection or Dine-in
- Choose **Timing**: ASAP or select a time slot
- Add optional **Special Requests** (allergies, preferences)
- Choose **Payment**: Cash or Card (demo, not processed)
- Review **Order Summary** (right sidebar)
- Click **"Place Order"**

### **6. Track Order Status**
- Automatically redirected to order tracking page
- Watch order progress: Pending → Confirmed → Preparing → Ready → Completed
- Status updates every 5 seconds (demo)
- Shows all order details

### **7. View Order History**
- Click your name in the top-right header
- Select "Account" (or visit `/account`)
- See all past orders
- Click any order to view its details again

### **8. Logout**
- Click the red **X** button in top-right header
- Automatically redirected to home

---

## 🔑 Key Features

### **Shopping Cart**
- Located at bottom-right corner (always accessible)
- Shows number of items in cart
- Slide-out drawer with all items
- Adjust quantities or remove items
- Real-time total calculation

### **User Menu**
- Top-right header shows login status
- Logged-in users see their name
- Quick access to account page
- Logout button

### **Order Tracking**
```
Pending     ✓
  ↓
Confirmed   ✓
  ↓
Preparing   🍳
  ↓
Ready       ✓
  ↓
Completed   ✓
```

### **Data Storage**
All data stored in browser (localStorage):
- User accounts
- Shopping cart
- Order history
- Order tracking

---

## 🛣️ Website Routes

| URL | Purpose | Requires Login |
|-----|---------|----------------|
| `/` | Menu browsing | No |
| `/login` | Sign up / Log in | No |
| `/checkout` | Place order | Yes |
| `/orders/:id` | Track order | Yes |
| `/account` | User profile & history | Yes |

---

## 🎨 UI/UX Improvements

### **Visual Enhancements**
- "+" buttons on menu items for quick add-to-cart
- Cart drawer with smooth animations
- Order status progress bar
- User greeting in header
- Responsive design (mobile, tablet, desktop)

### **User Experience**
- Cart items persist between page refreshes
- Auto-login on page reload
- Order history always available
- Smooth page transitions
- Clear error messages

---

## 🔧 Configuration

All settings are in these files:

**Menu Data:**
- `src/data/menu.ts` - Food items, prices, categories

**Styling:**
- `src/index.css` - Global styles
- `src/App.css` - Menu-specific styles
- `tailwind.config.js` - Tailwind configuration

**Features:**
- `src/context/auth.tsx` - Authentication logic
- `src/context/cart.tsx` - Shopping cart logic
- `src/context/orders.tsx` - Order management

---

## ⚙️ Important Notes

### **Demo Features**
- ✅ No actual payment processing
- ✅ No backend server (all data in browser)
- ✅ No email confirmations
- ✅ Order status progresses automatically

### **Production Considerations**
When deploying to production:
1. Connect to real backend API
2. Implement proper authentication
3. Add payment processing (Stripe, PayPal, etc.)
4. Set up email notifications
5. Use secure password hashing
6. Implement real-time WebSockets for order updates
7. Add database (PostgreSQL, MongoDB, etc.)

---

## 🐛 Troubleshooting

### **Port Already in Use**
```bash
# Kill process on port 5173
# Or use a different port
npm run dev -- --port 3000
```

### **npm install fails**
```bash
npm install --legacy-peer-deps
```

### **Styling issues**
```bash
# Rebuild Tailwind CSS
npm run build
```

### **Clear localStorage (Reset All Data)**
Open browser console (F12) and run:
```javascript
localStorage.clear()
```

---

## 📱 Mobile Testing

The website is fully responsive:
- **Mobile:** Test on phone or use DevTools device mode
- **Tablet:** Works on iPad and similar sizes
- **Desktop:** Full experience on large screens

Press `F12` → Click mobile icon in DevTools to test mobile view.

---

## ✨ Next Steps

1. **Install dependencies:** `npm install`
2. **Start server:** `npm run dev`
3. **Test the full flow** (see section above)
4. **Customize styling** (colors, fonts, etc.)
5. **Add backend API** when ready for production
6. **Deploy to server** (Vercel, Netlify, etc.)

---

## 📞 Support

For questions about the implementation:
- Check `FEATURES.md` for detailed documentation
- Review code comments in component files
- Inspect browser console for error messages
- Use browser DevTools for debugging

---

**Enjoy your new ordering system! 🍔🔥**
