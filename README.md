# AROMA ROYALE — Premium Universal Cafe & Restaurant Website

> *"Where Every Taste Becomes a Memory."*

A luxury, responsive React.js web application for **AROMA ROYALE**, featuring an espresso-and-gold editorial design system, a 56-item menu catalog in UZS, persistent shopping cart with promo codes, API-ready Click/Payme test-mode checkout architecture, duplicate-protected table reservations, guest account portal, and a demo admin dashboard.

---

## Tech Stack

- **React 18** + **Vite**
- **React Router DOM v6**
- **Lucide React** icons
- **Context API** (`CartContext`, `AuthContext`)
- **LocalStorage** persistence for cart, promo codes, catalog edits, orders, reservations, and demo accounts
- **CSS3 Design System** (`variables.css`, `global.css`, `responsive.css`)

## Key Features

- **Home**: Editorial hero with luxury cafe photography, featured dishes, popular coffee, best-selling desserts, clickable special offers (`WELCOME10`, `AROMA15`), why choose us, guest reviews, interactive gallery lightbox, and newsletter signup.
- **Menu (56 Products, 11 Categories)**: Coffee, Tea, Fresh Drinks, Breakfast, Burgers, Pizza, Pasta, Main Courses, Salads, Desserts, and Cakes — with real-time search, category tabs, price/popularity/rating sort, and "Special Offers Only" filter.
- **Product Details**: Large photography, tasting ingredients, serving size, prep time, quantity stepper, and related pairings.
- **Shopping Cart & Slide-Over Drawer**: Persistent LocalStorage cart, quantity controls, complimentary delivery threshold progress (250 000 UZS), and validated promo codes (`WELCOME10` = 10%, `AROMA15` = 15%).
- **Checkout & Payment**: Delivery vs. Pickup toggle, validated customer form, Cash / Card POS / Online Payment (Click & Payme API-ready **Test Mode** structure that never simulates a real bank charge and documents server-side webhook verification), and unique order confirmation receipt (`AR-YYYY-XXXX`).
- **Table Reservation**: Interactive time slots, live table availability across 6 dining zones, party size validation, duplicate booking prevention per table + date + time, and unique reservation ID (`RES-XXXX`).
- **User Account & Order History**: Demo Login/Register (explicitly framed as frontend demonstration, prepared for future JWT/backend auth), profile management, one-click reorder, and reservation cancellation.
- **Admin Dashboard (Demo)**: Overview revenue KPIs & category distribution chart, live CRUD Product Management (Add, Edit, Delete, Reset Defaults), Order status workflow, and Reservation management.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Demo Promo Codes & Credentials

- **Promo Codes**: `WELCOME10` (10% off), `AROMA15` (15% off)
- **Demo Guest Account**: `guest@aromaroyale.example` / `demo1234` (or click *One-Click Demo Guest Sign In*)
