# 🏗️ ARCHITECTURE DIAGRAM

## Application Structure

```
┌─────────────────────────────────────────────────────────────┐
│                      BROWSER (Client)                       │
│                                                             │
│  ┌────────────────────────────────────────────────────┐   │
│  │            React Router (BrowserRouter)             │   │
│  │                                                     │   │
│  │  ┌──────────────┐  ┌──────────────┐               │   │
│  │  │  Routes      │  │  Navigation  │               │   │
│  │  │  - /         │  │  - Login     │               │   │
│  │  │  - /login    │  │  - Logout    │               │   │
│  │  │  - /checkout │  │  - Redirect  │               │   │
│  │  │  - /orders   │  │              │               │   │
│  │  │  - /account  │  │              │               │   │
│  │  └──────────────┘  └──────────────┘               │   │
│  └────────────────────────────────────────────────────┘   │
│                            │                               │
│                            ▼                               │
│  ┌────────────────────────────────────────────────────┐   │
│  │          Context Providers (State)                 │   │
│  │                                                     │   │
│  │  ┌──────────────┐  ┌──────────────┐               │   │
│  │  │ AuthProvider │  │ CartProvider │               │   │
│  │  │              │  │              │               │   │
│  │  │ • user       │  │ • items      │               │   │
│  │  │ • login()    │  │ • total      │               │   │
│  │  │ • signup()   │  │ • addItem()  │               │   │
│  │  │ • logout()   │  │ • removeItem │               │   │
│  │  └──────────────┘  └──────────────┘               │   │
│  │                                                     │   │
│  │  ┌──────────────┐                                 │   │
│  │  │OrdersProvider│                                 │   │
│  │  │              │                                 │   │
│  │  │ • orders     │                                 │   │
│  │  │ • status     │                                 │   │
│  │  │ • create()   │                                 │   │
│  │  │ • update()   │                                 │   │
│  │  └──────────────┘                                 │   │
│  └────────────────────────────────────────────────────┘   │
│                            │                               │
│                            ▼                               │
│  ┌────────────────────────────────────────────────────┐   │
│  │            Page Components (Routes)                │   │
│  │                                                     │   │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐  │   │
│  │  │  MenuApp   │  │   Login    │  │  Checkout  │  │   │
│  │  │            │  │            │  │            │  │   │
│  │  │ Categories │  │ Sign up    │  │ Order Form │  │   │
│  │  │ Items      │  │ Login      │  │ Summary    │  │   │
│  │  │ Details    │  │ Demo Info  │  │ Payment    │  │   │
│  │  └────────────┘  └────────────┘  └────────────┘  │   │
│  │                                                     │   │
│  │  ┌────────────┐  ┌────────────┐                   │   │
│  │  │OrderStatus │  │  Account   │                   │   │
│  │  │            │  │            │                   │   │
│  │  │ Progress   │  │ Profile    │                   │   │
│  │  │ Details    │  │ History    │                   │   │
│  │  │ Tracking   │  │ Logout     │                   │   │
│  │  └────────────┘  └────────────┘                   │   │
│  └────────────────────────────────────────────────────┘   │
│                            │                               │
│                            ▼                               │
│  ┌────────────────────────────────────────────────────┐   │
│  │          UI Components (Shared)                    │   │
│  │                                                     │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐         │   │
│  │  │CartDrawer│  │Quantity  │  │RequireAuth          │   │
│  │  │          │  │Control   │  │          │         │   │
│  │  │• Items   │  │          │  │Protected │         │   │
│  │  │• Total   │  │• +/- btns│  │Routes    │         │   │
│  │  │• Manage  │  │• Display │  │          │         │   │
│  │  └──────────┘  └──────────┘  └──────────┘         │   │
│  └────────────────────────────────────────────────────┘   │
│                            │                               │
└────────────────────────────┼───────────────────────────────┘
                             │
                             ▼
                    ┌──────────────────┐
                    │   localStorage   │
                    │                  │
                    │ • butcher_user   │
                    │ • butcher_users  │
                    │ • butcher_cart   │
                    │ • butcher_orders │
                    └──────────────────┘
```

---

## State Flow Diagram

```
                        USER OPENS APP
                             │
                             ▼
                     ┌────────────────┐
                     │ Load from      │
                     │ localStorage   │
                     └────────────────┘
                             │
                ┌────────────┴────────────┐
                │                         │
                ▼                         ▼
            ┌────────┐              ┌─────────┐
            │ Logged │              │ Not     │
            │ In?    │              │ Logged  │
            └────────┘              │ In?     │
                │                   └─────────┘
         ┌──────┴──────┐                  │
         │             │                  ▼
         ▼             ▼            ┌──────────────┐
    ┌────────┐   ┌────────┐        │ Show Login   │
    │  Home  │   │ Cart   │        │ / Sign Up    │
    │ Page   │   │ Drawer │        └──────────────┘
    └────────┘   └────────┘              │
         │             │          ┌──────┴──────┐
         ▼             ▼          │             │
    ┌──────────┐  ┌──────────┐    ▼             ▼
    │ Browse   │  │ Add/      ┌────────┐  ┌──────────┐
    │ Menu     │  │ Remove    │ Login  │  │ Sign Up  │
    │ Items    │  │ Items     └────────┘  └──────────┘
    └──────────┘  └──────────┘      │           │
         │             │            └─────┬─────┘
         │             │                  │
         └──────┬──────┘                  │
                │                        │
                ├────────────────────────┘
                │
                ▼
        ┌──────────────┐
        │ Proceed to   │
        │ Checkout     │
        └──────────────┘
                │
                ▼
        ┌──────────────┐
        │ Fill Order   │
        │ Details      │
        └──────────────┘
                │
                ▼
        ┌──────────────┐
        │ Place Order  │
        │ Create Order │
        └──────────────┘
                │
                ▼
        ┌──────────────┐
        │ Track Order  │
        │ Status Page  │
        └──────────────┘
                │
                ├─→ Pending
                ├─→ Confirmed
                ├─→ Preparing
                ├─→ Ready
                └─→ Completed
                │
                ▼
        ┌──────────────┐
        │ View Account │
        │ Order History│
        └──────────────┘
```

---

## Component Hierarchy

```
App (Main Entry)
│
├── BrowserRouter
│   │
│   ├── AuthProvider
│   │   ├── OrdersProvider
│   │   │   ├── CartProvider
│   │   │   │   ├── ScrollToTop
│   │   │   │   ├── CartDrawer (floating)
│   │   │   │   │
│   │   │   │   └── Routes
│   │   │   │       ├── Route "/"
│   │   │   │       │   └── MenuApp
│   │   │   │       │       ├── SiteHeader
│   │   │   │       │       │   ├── LogoBadge
│   │   │   │       │       │   ├── BrandLockup
│   │   │   │       │       │   └── Buttons (Auth/Menu)
│   │   │   │       │       │
│   │   │   │       │       ├── SplashScreen
│   │   │   │       │       │
│   │   │   │       │       ├── WelcomeScreen
│   │   │   │       │       │   └── Hero Section
│   │   │   │       │       │
│   │   │   │       │       ├── CategoryNavigation
│   │   │   │       │       │
│   │   │   │       │       ├── MenuHome / CategoryView
│   │   │   │       │       │   └── FoodCard (with + button)
│   │   │   │       │       │       └── QuantityControl
│   │   │   │       │       │
│   │   │   │       │       ├── FoodDetailView
│   │   │   │       │       │   └── Add to Cart Button
│   │   │   │       │       │
│   │   │   │       │       └── Footer
│   │   │   │       │
│   │   │   │       ├── Route "/login"
│   │   │   │       │   └── Login
│   │   │   │       │       ├── Sign Up Form
│   │   │   │       │       └── Log In Form
│   │   │   │       │
│   │   │   │       ├── Route "/checkout" (RequireAuth)
│   │   │   │       │   └── Checkout
│   │   │   │       │       ├── Customer Info
│   │   │   │       │       ├── Order Type Selection
│   │   │   │       │       ├── Timing Selection
│   │   │   │       │       ├── Payment Selection
│   │   │   │       │       └── Order Summary
│   │   │   │       │
│   │   │   │       ├── Route "/orders/:id" (RequireAuth)
│   │   │   │       │   └── OrderStatus
│   │   │   │       │       ├── Status Progress
│   │   │   │       │       ├── Status Message
│   │   │   │       │       └── Order Details
│   │   │   │       │
│   │   │   │       └── Route "/account" (RequireAuth)
│   │   │   │           └── Account
│   │   │   │               ├── User Profile
│   │   │   │               ├── Order History
│   │   │   │               └── Logout Button
```

---

## Data Flow: Adding Item to Cart

```
User Click "+" on FoodCard
         │
         ▼
FoodCard Component
         │
         ├─ Calls: onAddToCart(item)
         │
         ▼
MenuApp / CategoryView
         │
         ├─ Calls: useCart().addItem(item, 1)
         │
         ▼
CartProvider Context
         │
         ├─ Updates: items state
         ├─ Saves to: localStorage['butcher_cart']
         ├─ Recalculates: total
         ├─ Recalculates: itemCount
         │
         ▼
CartDrawer Component
         │
         ├─ Receives: items, total, itemCount
         ├─ Updates: cart display
         ├─ Shows: new counter badge
         │
         ▼
UI Re-renders
         │
         └─ User sees item in cart ✓
```

---

## Data Flow: Placing Order

```
User Fills Checkout Form
         │
         ▼
Checkout Page
         │
         ├─ Collects: orderType, scheduledTime, notes, paymentMethod
         ├─ Gets: items from CartProvider
         ├─ Gets: user from AuthProvider
         │
         ▼
User Clicks "Place Order"
         │
         ├─ Calls: createOrder()
         │
         ▼
OrdersProvider Context
         │
         ├─ Creates: new Order object
         ├─ Generates: unique orderId
         ├─ Saves to: localStorage['butcher_orders']
         ├─ Starts: auto-progression simulation
         │
         ▼
Clears Cart
         │
         ├─ Calls: clearCart()
         ├─ Clears: localStorage['butcher_cart']
         │
         ▼
Redirect to OrderStatus
         │
         └─ User sees order tracking ✓
```

---

## Authentication Flow

```
User Enters Credentials
         │
    ┌────┴────┐
    │          │
    ▼          ▼
Sign Up    Log In
    │          │
    ├─────┬────┤
         │
         ▼
Validate Input
         │
    ┌────┴────┐
    │          │
    ▼          ▼
Valid     Invalid
    │          │
    │          └─→ Show Error Message
    │
    ▼
Check if Email Exists
    │
    ┌──────────────┐
    │              │
    ▼              ▼
Exists         Not Exists
(Log In)       (Sign Up)
    │              │
    ├──┬────┐      ├─→ Create User
    │  │    │      └─→ Save to localStorage
    │  │    │
    ▼  ▼    ▼
    Hash Password
         │
         ▼
    Compare Hash
         │
    ┌────┴────┐
    │          │
    ▼          ▼
Match     No Match
    │          │
    ▼          ▼
Login     Show Error
Success
    │
    ├─→ Save User to State
    ├─→ Save to localStorage
    ├─→ Redirect to Home
    │
    └─→ User Logged In ✓
```

---

## Order Status Progression

```
Order Placed
     │
     ▼ (auto-updates every 5 seconds)
┌─────────────────┐
│   PENDING ✓     │  ← Initial state
└─────────────────┘
     │
     ▼ (wait 5s)
┌─────────────────┐
│  CONFIRMED ✓    │  ← Order confirmed by restaurant
└─────────────────┘
     │
     ▼ (wait 5s)
┌─────────────────┐
│  PREPARING 🍳   │  ← Kitchen preparing food
└─────────────────┘
     │
     ▼ (wait 5s)
┌─────────────────┐
│   READY ✓       │  ← Food ready for pickup
└─────────────────┘
     │
     ▼ (wait 5s)
┌─────────────────┐
│  COMPLETED ✓    │  ← Order complete
└─────────────────┘
```

---

## Route Protection

```
App Routes
     │
     ├─ "/" (PUBLIC)
     │   └─ MenuApp ✓
     │
     ├─ "/login" (PUBLIC)
     │   └─ Login ✓
     │
     ├─ "/checkout" (PROTECTED)
     │   └─ RequireAuth
     │       ├─ Logged In? ✓ → Checkout
     │       └─ Not Logged? → Redirect /login
     │
     ├─ "/orders/:id" (PROTECTED)
     │   └─ RequireAuth
     │       ├─ Logged In? ✓ → OrderStatus
     │       └─ Not Logged? → Redirect /login
     │
     ├─ "/account" (PROTECTED)
     │   └─ RequireAuth
     │       ├─ Logged In? ✓ → Account
     │       └─ Not Logged? → Redirect /login
     │
     └─ "*" (CATCH-ALL)
         └─ Redirect "/"
```

---

This architecture ensures:
- ✅ Proper separation of concerns
- ✅ Reusable components
- ✅ Centralized state management
- ✅ Protected routes
- ✅ Data persistence
- ✅ Clean data flows
