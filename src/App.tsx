<<<<<<< HEAD
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BrowserRouter, Navigate, Routes, Route, useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  Flame,
  Home,
  LogOut,
  MapPin,
  Menu,
  Sparkles,
  Utensils,
  X,
} from 'lucide-react';
import {
  heroImage,
  logoImage,
  menuCategories,
  type MenuCategory,
  type MenuItem,
} from '@/data/menu';
import { CartProvider } from '@/context/cart';
import { AuthProvider } from '@/context/auth';
import { OrdersProvider } from '@/context/orders';
import { CartDrawer } from '@/components/CartDrawer';
import { RequireAuth } from '@/components/RequireAuth';
import { useCart } from '@/context/cart';
import { useAuth } from '@/context/auth';
import Login from '@/pages/Login';
import Checkout from '@/pages/Checkout';
import OrderStatus from '@/pages/OrderStatus';
import Account from '@/pages/Account';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

function BrandLockup({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`brand-lockup ${compact ? 'brand-lockup--compact' : ''}`}>
      <span>THE</span>
      <strong>BUTCHER</strong>
      <small>MONATE CORNER</small>
    </div>
  );
}

function LogoBadge({ className = '' }: { className?: string }) {
  return (
    <div className={`logo-badge ${className}`}>
      <img src={logoImage} alt="The Butcher Monate Corner original logo" />
    </div>
  );
}

function SplashScreen() {
  return (
    <motion.div
      className="splash-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="splash-glow" />
      <motion.div
        className="splash-logo"
        initial={{ opacity: 0, scale: 0.88, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <LogoBadge />
      </motion.div>
      <motion.div
        className="splash-rule"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.5, duration: 0.45 }}
      />
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.62, duration: 0.4 }}
      >
        GOOD FOOD. GOOD TIMES.
      </motion.p>
    </motion.div>
  );
}

function CategoryCard({
  category,
  onClick,
  index,
}: {
  category: MenuCategory;
  onClick: () => void;
  index: number;
}) {
  return (
    <motion.button
      type="button"
      className="category-card"
      onClick={onClick}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.07, duration: 0.5 }}
      whileTap={{ scale: 0.985 }}
    >
      <img src={category.image} alt={category.imageAlt} loading="lazy" />
      <span className="category-card__shade" />
      <span className="category-card__topline">
        <span>{category.number}</span>
        <span className="category-card__arrow">
          <ArrowUpRight />
        </span>
      </span>
      <span className="category-card__content">
        <span className="category-card__name">{category.name}</span>
        <span className="category-card__subtitle">{category.subtitle}</span>
      </span>
    </motion.button>
  );
}

function WelcomeScreen({ onExplore }: { onExplore: () => void }) {
  return (
    <section className="welcome-screen" id="welcome">
      <div className="welcome-screen__grain" />
      <div className="welcome-screen__image-wrap">
        <motion.img
          src={heroImage}
          alt="A platter of grilled meats on a restaurant table"
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
        />
      </div>
      <div className="welcome-screen__overlay" />
      <div className="page-shell welcome-screen__inner">
        <motion.div
          className="welcome-screen__topbar"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.45 }}
        >
          <LogoBadge className="logo-badge--small" />
          <span className="welcome-screen__location">
            <MapPin size={14} strokeWidth={2.5} /> Soshanguve
          </span>
        </motion.div>

        <motion.div
          className="welcome-screen__copy"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.35, duration: 0.55 }}
        >
          <p className="eyebrow"><span /> Monate Corner <span /></p>
          <h1>GOOD FOOD.<br /><em>GOOD TIMES.</em></h1>
          <p className="welcome-screen__intro">
            Your favourites are waiting. Take a look around and find something delicious.
          </p>
          <motion.button
            type="button"
            className="button button--orange"
            onClick={onExplore}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.97 }}
          >
            Explore our menu <ArrowRight size={18} />
          </motion.button>
        </motion.div>

        <motion.div
          className="welcome-screen__footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.4 }}
        >
          <span>342 Block FF, Soshanguve</span>
          <span className="welcome-screen__scroll"><span /> Scroll to explore</span>
        </motion.div>
      </div>
    </section>
  );
}

function MenuHome({ onSelectCategory }: { onSelectCategory: (category: MenuCategory) => void }) {
  return (
    <main className="menu-home" id="menu-home">
      <div className="page-shell">
        <motion.div
          className="section-heading section-heading--home"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div>
            <p className="eyebrow eyebrow--dark"><span /> Browse the menu</p>
            <h2>What are you<br /><em>in the mood for?</em></h2>
          </div>
          <p className="section-heading__aside">No orders. No fuss.<br />Just good food to discover.</p>
        </motion.div>

        <div className="category-grid">
          {menuCategories.map((category, index) => (
            <CategoryCard
              key={category.id}
              category={category}
              index={index}
              onClick={() => onSelectCategory(category)}
            />
          ))}
        </div>

        <div className="menu-home__note">
          <Sparkles size={16} />
          <span>Fresh ideas for every appetite</span>
        </div>
      </div>
    </main>
  );
}

function FoodCard({ item, onClick, onAddToCart }: { item: MenuItem; onClick: () => void; onAddToCart: (e: React.MouseEvent) => void }) {
  return (
    <motion.div
      className="food-card-wrapper"
      whileHover={{ y: -3 }}
      layout
    >
      <motion.button
        type="button"
        className="food-card"
        onClick={onClick}
        whileTap={{ scale: 0.985 }}
      >
        <span className="food-card__mark"><Utensils size={17} /></span>
        <span className="food-card__name">{item.name}</span>
        <span className="food-card__price">{item.price}</span>
        <span className="food-card__view"><Eye size={15} /></span>
      </motion.button>
      <button
        type="button"
        onClick={onAddToCart}
        className="food-card__add-btn"
        title="Add to cart"
        aria-label={`Add ${item.name} to cart`}
      >
        <span>+</span>
      </button>
    </motion.div>
  );
}

function CategoryView({
  category,
  onBack,
  onSelectItem,
  onAddToCart,
}: {
  category: MenuCategory;
  onBack: () => void;
  onSelectItem: (item: MenuItem) => void;
  onAddToCart: (item: MenuItem) => void;
}) {
  return (
    <motion.main
      className="category-view"
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -18 }}
      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="page-shell">
        <button type="button" className="back-button" onClick={onBack}>
          <ArrowLeft size={18} /> All categories
        </button>
        <div className="category-view__hero">
          <div>
            <p className="eyebrow eyebrow--dark"><span /> {category.number} / 05</p>
            <h1>{category.name}</h1>
            <p>{category.subtitle}</p>
          </div>
          <div className="category-view__image">
            <img src={category.image} alt={category.imageAlt} />
          </div>
        </div>

        <div className="category-view__body">
          <div className="category-view__label">
            <span>On the menu</span>
            <span>{category.items.length} {category.items.length === 1 ? 'favourite' : 'favourites'}</span>
          </div>
          <div className="food-list">
            {category.items.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06, duration: 0.35 }}
              >
                <FoodCard
                  item={item}
                  onClick={() => onSelectItem(item)}
                  onAddToCart={(e) => {
                    e.stopPropagation();
                    onAddToCart(item);
                  }}
                />
              </motion.div>
            ))}
          </div>
          {category.note && (
            <div className="serving-note">
              <Flame size={18} />
              <div>
                <strong>Good to know</strong>
                <p>{category.note}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.main>
  );
}

function FoodDetailView({
  item,
  category,
  onClose,
  onAddToCart,
}: {
  item: MenuItem;
  category: MenuCategory;
  onClose: () => void;
  onAddToCart: () => void;
}) {
  return (
    <motion.div
      className="detail-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="food-detail"
        role="dialog"
        aria-modal="true"
        aria-label={`${item.name} details`}
        initial={{ opacity: 0, y: 36 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 36 }}
        transition={{ type: 'spring', damping: 27, stiffness: 280 }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="food-detail__image">
          <img src={category.image} alt={category.imageAlt} />
          <button type="button" className="close-button" onClick={onClose} aria-label="Close details">
            <X size={19} />
          </button>
          <span className="food-detail__category">{category.name}</span>
        </div>
        <div className="food-detail__copy">
          <p className="eyebrow eyebrow--dark"><span /> On the menu</p>
          <h2>{item.name}</h2>
          <div className="food-detail__price">{item.price}</div>
          {category.note && <p className="food-detail__note">{category.note}</p>}
          <div className="flex gap-3">
            <button type="button" className="button button--dark flex-1" onClick={onClose}>
              Back to menu <ArrowLeft size={17} />
            </button>
            <button type="button" className="button button--orange flex-1" onClick={onAddToCart}>
              Add to Cart
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function SiteHeader({ activeCategory, onHome }: {
  activeCategory: MenuCategory | null;
  onHome: () => void;
}) {
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <header className={`site-header ${activeCategory ? 'site-header--light' : ''}`}>
      <button type="button" className="site-header__brand" onClick={onHome}>
        <LogoBadge className="logo-badge--tiny" />
        <BrandLockup compact />
      </button>
      <div className="site-header__right">
        <span className="site-header__address"><MapPin size={14} /> 342 Block FF, Soshanguve</span>
        <div className="flex gap-2">
          {isAuthenticated && user && (
            <>
              <button
                type="button"
                className="auth-pill"
                onClick={() => window.location.href = '/account'}
              >
                {user.name.split(' ')[0]}
              </button>
              <button
                type="button"
                className="auth-pill text-red-600 border-red-200"
                onClick={() => {
                  logout();
                  window.location.href = '/';
                }}
                title="Logout"
              >
                <LogOut size={16} />
              </button>
            </>
          )}
          {!isAuthenticated && (
            <button
              type="button"
              className="auth-pill"
              onClick={() => window.location.href = '/login'}
            >
              Login
            </button>
          )}
          <button type="button" className="menu-pill" onClick={onHome}>
            <Menu size={17} /> Menu
          </button>
        </div>
      </div>
    </header>
  );
}

function CategoryNavigation({
  activeCategory,
  onHome,
  onSelectCategory,
}: {
  activeCategory: MenuCategory | null;
  onHome: () => void;
  onSelectCategory: (category: MenuCategory) => void;
}) {
  return (
    <nav className="category-nav" aria-label="Menu categories">
      <div className="page-shell category-nav__inner">
        <button type="button" className={!activeCategory ? 'is-active' : ''} onClick={onHome}>All</button>
        {menuCategories.map((category) => (
          <button
            type="button"
            key={category.id}
            className={activeCategory?.id === category.id ? 'is-active' : ''}
            onClick={() => onSelectCategory(category)}
          >
            {category.shortName}
          </button>
        ))}
      </div>
    </nav>
  );
}

function ArrowUpRight() {
  return <ArrowRight size={16} />;
}

function MenuApp() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeCategory, setActiveCategory] = useState<MenuCategory | null>(null);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { addItem } = useCart();

  useEffect(() => {
    const timer = window.setTimeout(() => setShowSplash(false), shouldReduceMotion ? 450 : 1350);
    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (showSplash) return;
    window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
  }, [activeCategory, showSplash, shouldReduceMotion]);

  const handleHome = () => {
    setActiveCategory(null);
    setSelectedItem(null);
    window.setTimeout(() => document.getElementById('menu-home')?.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' }), 20);
  };

  const handleExplore = () => {
    document.getElementById('menu-home')?.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
  };

  const handleSelectCategory = (category: MenuCategory) => {
    setSelectedItem(null);
    setActiveCategory(category);
  };

  const handleAddToCart = (item: MenuItem) => {
    addItem(item, 1);
  };

  const selectedCategory = selectedItem
    ? menuCategories.find((category) => category.id === selectedItem.category)
    : null;

  return (
    <div className="app-shell">
      <AnimatePresence mode="wait">
        {showSplash && <SplashScreen />}
      </AnimatePresence>

      {!showSplash && (
        <>
          <SiteHeader activeCategory={activeCategory} onHome={handleHome} />
          {!activeCategory && <WelcomeScreen onExplore={handleExplore} />}
          <CategoryNavigation
            activeCategory={activeCategory}
            onHome={handleHome}
            onSelectCategory={handleSelectCategory}
          />
          <AnimatePresence mode="wait">
            {activeCategory ? (
              <CategoryView
                key={activeCategory.id}
                category={activeCategory}
                onBack={handleHome}
                onSelectItem={setSelectedItem}
                onAddToCart={handleAddToCart}
              />
            ) : (
              <MenuHome key="home" onSelectCategory={handleSelectCategory} />
            )}
          </AnimatePresence>
          <footer className="site-footer">
            <div className="page-shell site-footer__inner">
              <BrandLockup />
              <span>Good food. Good times.</span>
              <span>342 Block FF, Soshanguve</span>
            </div>
          </footer>
          <AnimatePresence>
            {selectedItem && selectedCategory && (
              <FoodDetailView
                item={selectedItem}
                category={selectedCategory}
                onClose={() => setSelectedItem(null)}
                onAddToCart={() => {
                  handleAddToCart(selectedItem);
                  setSelectedItem(null);
                }}
              />
            )}
          </AnimatePresence>
          {activeCategory && (
            <button type="button" className="floating-home" onClick={handleHome} aria-label="Back to all menu categories">
              <Home size={17} />
            </button>
          )}
        </>
      )}
    </div>
  );
}

function ScrollToTop() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (hash) {
=======
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import { BrowserRouter, Navigate, Routes, Route, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Specials from "./pages/Specials";
import Menu from "./pages/Menu";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Checkout from "./pages/Checkout";
import OrderStatus from "./pages/OrderStatus";
import Account from "./pages/Account";
import { RequireAuth } from "@/components/RequireAuth";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CartProvider } from "@/context/cart";
import { AuthProvider } from "@/context/auth";
import { OrdersProvider } from "@/context/orders";

const queryClient = new QueryClient();

/** Start each new page at the top, or at the #section the link points to. */
const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (hash) {
      // Wait a frame so the target section has rendered.
>>>>>>> 75cd753872a2616b6703381ac66cf69e23ac0062
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" }));
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, key]);
  return null;
<<<<<<< HEAD
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <OrdersProvider>
          <CartProvider>
            <ScrollToTop />
            <CartDrawer />
            <Routes>
              <Route path="/" element={<MenuApp />} />
              <Route path="/login" element={<Login />} />
              <Route path="/checkout" element={<RequireAuth><Checkout /></RequireAuth>} />
              <Route path="/orders/:id" element={<RequireAuth><OrderStatus /></RequireAuth>} />
              <Route path="/account" element={<RequireAuth><Account /></RequireAuth>} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </CartProvider>
        </OrdersProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
=======
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <OrdersProvider>
          <CartProvider>
            <BrowserRouter>
              <ScrollToTop />
              <CartDrawer />
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/about" element={<About />} />
                <Route path="/menu" element={<Menu />} />
                <Route path="/specials" element={<Specials />} />
                <Route path="/services" element={<Navigate to="/specials" replace />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<Login />} />
                <Route path="/checkout" element={<RequireAuth><Checkout /></RequireAuth>} />
                <Route path="/orders/:id" element={<RequireAuth><OrderStatus /></RequireAuth>} />
                <Route path="/account" element={<RequireAuth><Account /></RequireAuth>} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </CartProvider>
        </OrdersProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);
>>>>>>> 75cd753872a2616b6703381ac66cf69e23ac0062

export default App;
