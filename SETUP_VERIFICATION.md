# ✅ Setup Verification & Deployment Guide

## 🔍 Pre-Installation Checklist

Before you install dependencies, verify you have:

- [ ] Node.js installed (v18+): Run `node --version`
- [ ] npm installed (v9+): Run `npm --version`
- [ ] Git installed (optional): Run `git --version`
- [ ] At least 500MB free disk space
- [ ] Internet connection for npm packages

---

## 📥 Installation Steps

### **Step 1: Navigate to Project Directory**
```bash
cd "C:\Users\LENOVO\Downloads\project-bolt-sb1-jrvy6p8s\project"
```

### **Step 2: Install Dependencies**
```bash
npm install
```

**If you get warnings about peer dependencies:**
```bash
npm install --legacy-peer-deps
```

**Expected output:**
```
added XXX packages in X.XXs
```

### **Step 3: Verify Installation**
```bash
npm run typecheck
```

**Should complete without errors**

---

## 🚀 Starting the Development Server

### **Start the app:**
```bash
npm run dev
```

### **Expected output:**
```
  VITE v7.3.7  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### **Open in browser:**
Click the link or navigate to: **http://localhost:5173/**

---

## ✨ Initial App Verification

### **On First Load:**
1. ✅ Splash screen appears with logo
2. ✅ Splash fades to menu
3. ✅ Hero section visible
4. ✅ Menu categories display
5. ✅ Shopping cart button (bottom-right)
6. ✅ Login button (top-right)

### **Test Shopping:**
1. Click menu category
2. Click "+" on an item
3. Click cart button
4. Item appears in cart

### **Test Login:**
1. Click "Login" (top-right)
2. Click "Sign Up"
3. Fill in details
4. Click "Create Account"
5. Should redirect to home

### **Test Checkout:**
1. Add items to cart
2. Click cart → "Proceed to Checkout"
3. Fill in order details
4. Click "Place Order"
5. Should show order status

---

## 🏗️ Build for Production

### **Create production build:**
```bash
npm run build
```

### **Preview production build:**
```bash
npm run preview
```

### **Expected output:**
- `dist/` folder created
- Files ready for deployment
- Run preview to test locally

---

## 🌐 Deployment Options

### **Option 1: Vercel (Recommended)**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### **Option 2: Netlify**
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build and deploy
netlify deploy --prod --dir=dist
```

### **Option 3: GitHub Pages**
1. Build: `npm run build`
2. Push `dist/` to GitHub
3. Enable GitHub Pages in settings

### **Option 4: Traditional Server**
1. Build: `npm run build`
2. Upload `dist/` folder to server
3. Configure web server to serve `index.html`

---

## 🧪 Testing Checklist

### **Frontend Features**
- [ ] Menu loads without errors
- [ ] All categories accessible
- [ ] Items display with prices
- [ ] Add to cart works
- [ ] Cart drawer opens/closes
- [ ] Quantities can be adjusted
- [ ] Logout button works
- [ ] Clear cart works

### **Authentication**
- [ ] Sign up form validates
- [ ] Login form accepts valid credentials
- [ ] Invalid login shows error
- [ ] Session persists on page reload
- [ ] Logout clears session

### **Checkout**
- [ ] Checkout requires login
- [ ] Order type selection works
- [ ] Time selection works
- [ ] Payment method selection works
- [ ] Form validation works
- [ ] Order creation succeeds

### **Order Tracking**
- [ ] Order status page loads
- [ ] Status updates (auto-progression)
- [ ] Progress bar shows
- [ ] All order details display
- [ ] Can navigate back to menu

### **Account**
- [ ] Account page requires login
- [ ] User info displays correctly
- [ ] Order history shows all orders
- [ ] Can click order to view details
- [ ] Logout works from account page

---

## 🔧 Troubleshooting

### **Port Already in Use**
**Problem:** `Port 5173 is already in use`

**Solution:**
```bash
# Use different port
npm run dev -- --port 3000

# Or kill process on port 5173
# Windows PowerShell:
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

### **npm install Fails**
**Problem:** Installation errors with peer dependencies

**Solution:**
```bash
npm install --legacy-peer-deps
```

### **Styling Issues**
**Problem:** Tailwind CSS not applying

**Solution:**
```bash
# Clear node_modules and reinstall
rm -r node_modules package-lock.json
npm install

# Rebuild CSS
npm run build
```

### **Routes Not Working**
**Problem:** Page redirects to home or shows blank

**Solution:**
1. Check if logged in (some routes require auth)
2. Clear browser cache: Ctrl+Shift+Delete
3. Clear localStorage: F12 → Console → `localStorage.clear()`

### **Cart/Data Lost**
**Problem:** Items disappeared after refresh

**Solution:**
- Check if localStorage is enabled
- Verify browser privacy settings aren't blocking storage
- Check browser console for errors

### **Login Issues**
**Problem:** Can't sign up or login

**Solution:**
```bash
# Clear user data
# In browser console:
localStorage.removeItem('butcher_users');
localStorage.removeItem('butcher_user');
```

---

## 📊 Performance Optimization

### **For Production:**

```bash
# Build with optimization
npm run build

# Check bundle size
npx vite --mode analyze
```

### **Optimization Tips:**
1. Enable gzip compression on server
2. Use CDN for static assets
3. Implement lazy loading
4. Cache-bust on updates
5. Minify CSS/JS (automatic with build)

---

## 🔐 Security Checklist

### **Before Deployment:**
- [ ] Remove console.log statements
- [ ] Update environment variables
- [ ] Check for hardcoded secrets
- [ ] Enable HTTPS
- [ ] Set security headers
- [ ] Implement rate limiting
- [ ] Validate all user inputs
- [ ] Use CORS properly

### **Environment Variables:**
Create `.env.production`:
```
VITE_API_URL=https://your-api.com
VITE_PUBLIC_KEY=your-public-key
```

---

## 📱 Testing on Different Devices

### **Mobile Testing:**
1. Use Firefox DevTools (F12)
2. Click device toolbar icon
3. Test on iPhone/Android sizes
4. Test landscape/portrait modes

### **Real Device Testing:**
```bash
# Get local IP
ipconfig getifaddr en0  # Mac
ipconfig              # Windows

# Access from other device
http://YOUR_IP:5173
```

---

## 📈 Monitoring & Maintenance

### **Monitor After Deployment:**
1. Check error logs
2. Monitor performance
3. Track user behavior
4. Check conversion rates
5. Monitor server resources

### **Regular Maintenance:**
1. Update dependencies: `npm update`
2. Check for security vulnerabilities: `npm audit`
3. Fix security issues: `npm audit fix`
4. Review error logs weekly
5. Update content as needed

---

## 📞 Support Resources

### **If You Get Stuck:**
1. Check error message in browser console (F12)
2. Look at network tab for failed requests
3. Check `src/` files for syntax errors
4. Run `npm run lint` to check for issues
5. Clear cache and restart dev server

### **Useful Commands:**
```bash
npm run dev          # Start development
npm run build        # Build for production
npm run preview      # Test production build
npm run lint         # Check code quality
npm run typecheck    # Check TypeScript
npm install          # Install dependencies
npm audit            # Check for vulnerabilities
npm audit fix        # Auto-fix vulnerabilities
```

---

## ✅ Final Checklist Before Launch

- [ ] All dependencies installed
- [ ] Dev server runs without errors
- [ ] All routes accessible
- [ ] Shopping flow works end-to-end
- [ ] Login/signup works
- [ ] Orders can be placed
- [ ] Order tracking shows updates
- [ ] Account page displays correctly
- [ ] Mobile version works
- [ ] No console errors
- [ ] No TypeScript errors
- [ ] Build succeeds: `npm run build`
- [ ] Production preview works: `npm run preview`
- [ ] Environment variables set up
- [ ] Ready to deploy

---

## 🚀 Deployment Checklist

**Before deploying:**
1. [ ] Run `npm run build` - no errors
2. [ ] Run `npm run preview` - works correctly
3. [ ] All routes accessible
4. [ ] All features tested
5. [ ] Mobile version verified
6. [ ] Error handling works
7. [ ] Performance acceptable
8. [ ] Security checks passed

**During deployment:**
1. [ ] Upload files correctly
2. [ ] Configure web server routing
3. [ ] Set environment variables
4. [ ] Enable HTTPS
5. [ ] Configure CORS if needed
6. [ ] Test all routes after deploy

**After deployment:**
1. [ ] Verify site loads
2. [ ] Test all features
3. [ ] Check error logs
4. [ ] Monitor performance
5. [ ] Get user feedback

---

## 🎉 Success!

If you've completed all checks, your ordering system is ready for production!

**Next steps:**
1. Share link with users
2. Monitor performance
3. Gather feedback
4. Plan improvements
5. Scale as needed

---

**Happy ordering! 🍔🔥**
