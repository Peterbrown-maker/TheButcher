# Project memory

## Product intent & audience

- Digital restaurant menu (browsing only — no cart, ordering, payments, or delivery) for The Butcher Monate Corner, tagline "GOOD FOOD. GOOD TIMES."
- Audience arrives mainly via WhatsApp links / QR codes on mobile phones; mobile-first is top priority, desktop/tablet secondary but must look professional.
- Flow: splash (~1–1.5s) → welcome/hero → category discovery → category view → food detail view (bottom sheet / full-screen), SPA-style with no page reloads.
- Explicitly excluded: About Us, Services, Blog, Careers, Contact pages, external redirects, e-commerce patterns.

## Brand personality & voice

- Premium but approachable: "professionally funded restaurant tech product," not a generic template or PDF-to-web menu.
- Copy is short, warm, confident ("Your favourites are waiting."); prices must feel accessible, not luxury-coded.
- Food photography is the visual hero; avoid clutter and excessive decoration.

## Visual design & UX direction

- Dark charcoal background with orange highlights; subtle orange glow effects; bold typography.
- Category discovery as a 2-column mobile grid (spacious premium grid on desktop) of large clickable photo cards with name + short subtitle; no long single list.
- Micro-interactions: card entrance animations, touch scaling, smooth image transitions, refined button feedback — restrained, not "gaming-like"; respect `prefers-reduced-motion`.
- Serving info (pap/rice/samp/two sides for traditional; chips + garden salad where specified) shown once as a note, not per card.
- Prices always visible (e.g. "R65"), never hidden behind interactions; food stays center of attention.
- Reusable components: SplashScreen, WelcomeScreen, MenuHome, CategoryCard, CategoryView, FoodCard, FoodDetailView, Navigation; images optimized, local assets preferred; skeleton/loading placeholders for images.

## Decisions, constraints & rationale

- Stack: React + TypeScript + Tailwind CSS + Framer Motion + Lucide icons (no extra UI/icon packages; see `.bolt/prompt` for global tooling rules).
- Menu data lives in a central config separate from UI for easy updates of items, prices, categories, images.
- 6 Wings price is ambiguous in source designs; rendered as "R120 / R130" pending confirmation — easy to update in data.
- Food photography used selectively (hero + category covers) rather than a photo per item.
- Selecting a category opens that category directly (no leftover welcome imagery above it).
- Strictly view-only detail screens with simple close/back; persistent way to return to main menu.

## Open questions & assumptions

- Confirm final 6 Wings price (R120 vs R130).
- Serving combinations for Russians & Quick Bites followed only where source menu specified; no assumptions made.
- Images: currently selective/supplied artwork plus a few supporting photos; may want real photography for all items later.