# Fine Nova Purifiers — Full-Stack Industrial & Domestic Water Purification Platform

Fine Nova is a production-quality, responsive full-stack e-commerce and wholesale B2B platform engineered for water purification systems, dispensers, high-pressure booster pumps, multi-stage filter cartridges, and spare parts.

Built with **React 18 + TypeScript + Vite**, **Tailwind CSS**, **Firebase Auth & Firestore**, **Razorpay Test Mode**, **OpenStreetMap Leaflet**, **Cloudinary**, and **n8n / Make.com** autonomous marketing pipelines.

---

## 🌟 Key Features Matrix

### 1. Customer Storefront
- **50+ Seeded Real Products**: Across 5 distinct categories:
  - **Purifiers**: 11 domestic & commercial RO+UV+UF+Alkaline systems (e.g., Ultra 12L, Under-Sink Tankless, Commercial 50 & 100 LPH, Hot & Cold Multi-Dispenser).
  - **Dispensers**: 10 models (Bottom-loading, stainless steel 40L/80L commercial coolers, touchless infrared water bars).
  - **Booster Pumps**: 10 models (Pure copper 24V/36V DC, 75 GPD, 100 GPD, 150 GPD, BLDC silent pumps, home pressure boosters).
  - **Filter Cartridges**: 11 items (80/100 GPD TFC RO membranes, 5-micron spun PP, 1000 IV CTO carbon blocks, bio-alkaline remineralizers, UV quartz sleeves).
  - **Spares & Fittings**: 11 items (24V stabilized SMPS, 4-way solenoid valves, digital TDS meters, food-grade LLDPE 1/4" tubing, quick-fit push connectors).
- **Search & Filter Engine**: Instant autocomplete search, category filtering, price sliders, in-stock toggles, and multi-criteria sorting.
- **Product Detail Page (PDP)**: Multi-angle image gallery with full-screen zoom / lightbox modal, interactive Indian pincode delivery estimator, detailed technical specifications tables, warranty terms, and WhatsApp inquiry buttons.
- **Cart & Calculations**: Dynamic quantity increment/decrement, free delivery calculation (free over ₹999), 18% GST calculation, discount coupon support (`FINENOVA10`, `WELCOME500`).
- **Checkout & OpenStreetMap GIS**: Interactive Leaflet map pin locator for pinpoint delivery accuracy (zero Google Maps billing required).
- **Payment Gateway**: Razorpay test mode integration (`rzp_test_...`) with test card autofill, simulated 3D-secure OTP verification, and serverless HMAC signature verification.
- **Order Tracking & Tax Invoices**: Order status timeline (Pending → Processing → Shipped → Delivered), courier consignment AWB tracking, and printable GST tax invoice generator.
- **Service & Maintenance Booking**: Purifier repair, installation, and AMC booking with issue type selector, date/time slot picker, OpenStreetMap location picker, and technician assignment status.
- **Referral Rewards Program**: Unique referral link generator (`NOVA-KARTIK-849`), referral earnings counter, and ₹500 discount vouchers.

### 2. Dealer Wholesale Portal
- **Role-Based Access Control**: Separate `/dealer/login` and `/dealer/register` flows with GSTIN and business details verification.
- **Admin Approval Workflow**: New dealers enter a `pending` state with a dedicated status dashboard. Once approved by an Admin, wholesale pricing unlocks immediately.
- **Wholesale Catalog & MOQ**: Wholesale catalog showing retail crossed out, wholesale price highlighted (25% to 45% margins), and Minimum Order Quantity (MOQ) validation.
- **Bulk Quantity Controls**: Quick quantity stepping (+5, +10, +25 units) and bulk cart validation.
- **B2B Purchase Orders**: Dedicated dealer order history with commercial invoices, Bill-To GSTIN input credit, and surface cargo freight tracking.

### 3. Admin Control Center
- **Executive KPI Dashboard**: Gross revenue counter, customer orders volume, pending dealer applications count, active technician service requests, and low stock inventory alerts.
- **Order Management (`/admin/orders`)**: Filter by status, update shipment progress, and assign logistics carrier tracking numbers (Blue Dart, Delhivery, DTDC).
- **Dealer Approvals (`/admin/dealers`)**: Inspect applicant GSTIN, business trade name, and approve/reject with 1-click.
- **Product Inventory CRUD (`/admin/products`)**: Create new products, edit pricing (retail and wholesale), adjust live stock levels with stepper controls, and delete obsolete SKUs.
- **Technician Dispatch (`/admin/services`)**: Assign certified technicians by name and phone number, update work progress notes, and view customer GPS coordinates on OpenStreetMap.
- **AI Instagram Marketing (`/admin/marketing`)**: Direct control panel to preview Google Gemini marketing copy, generate product captions with hashtags, preview Cloudinary creatives, and trigger automated Instagram posts.

### 4. AI Autonomous Marketing Pipeline
- **n8n / Make.com Automated Workflow**: Reads the next product daily at 09:00 AM IST, prompts Google Gemini 1.5/2.0 Flash for high-converting marketing copy with hashtags, optimizes the product creative on Cloudinary, publishes to Instagram Business feed via Meta Graph API, and records publication telemetry into Firestore.
- Complete workflow exports included in `/workflows/n8n-daily-instagram-marketing.json` and `/workflows/make-daily-marketing-workflow.json`.

---

## 👥 Demo Accounts (1-Click Switcher Available in Header)

A **Demo Switcher Banner** is permanently accessible at the top of the application for reviewers:

| Role | Email | Password | Access Privileges |
| :--- | :--- | :--- | :--- |
| **Customer** | `customer@finenova.com` | `Customer@123` | Retail storefront, cart, checkout, orders, service booking, referrals |
| **Approved Dealer** | `dealer@finenova.com` | `Dealer@123` | Wholesale catalog, bulk MOQ controls, B2B tax invoices, credit line |
| **Pending Dealer** | `pending.dealer@finenova.com` | `Dealer@123` | Application under review dashboard, estimated 24h approval notice |
| **Central Admin** | `admin@finenova.com` | `Admin@123` | Full dashboard, inventory CRUD, dealer approvals, technician dispatch, AI marketing |

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory based on `.env.example`:

```env
# 1. Firebase Configuration (Spark Free Tier)
VITE_FIREBASE_API_KEY=your_firebase_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=fine-nova-purifiers.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=fine-nova-purifiers
VITE_FIREBASE_STORAGE_BUCKET=fine-nova-purifiers.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456

# 2. Razorpay Test Mode Credentials
VITE_RAZORPAY_KEY_ID=rzp_test_finenova_demo_key
RAZORPAY_KEY_SECRET=your_razorpay_test_key_secret

# 3. EmailJS Credentials (Optional for Order Confirmation Emails)
VITE_EMAILJS_SERVICE_ID=service_finenova
VITE_EMAILJS_TEMPLATE_ID=template_order_confirm
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key

# 4. Google Gemini API (For AI Instagram Marketing Caption Workflow)
VITE_GEMINI_API_KEY=your_gemini_api_key
GEMINI_API_KEY=your_gemini_api_key

# 5. Cloudinary & Meta Instagram Graph API (For n8n / Make.com workflow)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
INSTAGRAM_BUSINESS_ACCOUNT_ID=17841400000000000
META_ACCESS_TOKEN=EAAG...your_long_lived_user_token
```

> [!NOTE]
> Fine Nova includes an intelligent **Dual-Mode Storage Adapter**:
> - If live Firebase credentials are provided, it connects to Firebase Auth and Cloud Firestore.
> - If credentials are omitted during offline evaluation, it falls back seamlessly to a persistent LocalStorage engine pre-seeded with all 52 products, demo accounts, sample orders, service bookings, and notifications.

---

## 🛠️ Local Development & Running

1. **Clone and Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Vite Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

3. **Build for Production**:
   ```bash
   npm run build
   ```

---

## 🚀 Deployment to Vercel

Fine Nova is pre-configured for seamless deployment to Vercel with serverless API functions:

1. **Push code to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "feat: complete Fine Nova water purifiers platform"
   git remote add origin https://github.com/your-username/fine-nova-purifiers.git
   git push -u origin main
   ```

2. **Deploy on Vercel**:
   - Go to [vercel.com](https://vercel.com/) and click **Add New Project**.
   - Import the `fine-nova-purifiers` repository.
   - Framework Preset: **Vite**.
   - In Environment Variables, add the keys from `.env.example`.
   - Click **Deploy**.

---

## 📁 Repository Architecture

```
FineNovaPurifiers/
├── api/                             # Vercel Serverless Functions
│   ├── razorpay/
│   │   ├── create-order.ts          # Server-side Razorpay order generation
│   │   └── verify-payment.ts        # Cryptographic HMAC-SHA256 signature verification
│   └── marketing/
│       └── generate-caption.ts      # Google Gemini 1.5/2.0 Flash prompt engine
├── src/
│   ├── types/                       # TypeScript models (Product, Order, User, Service, etc.)
│   ├── data/
│   │   └── seededProducts.ts        # 52 realistic water purification products across 5 categories
│   ├── context/
│   │   ├── AuthContext.tsx          # Multi-role authentication & instant demo switcher
│   │   ├── CartContext.tsx          # Retail & Wholesale MOQ cart, coupons, 18% GST
│   │   ├── ThemeContext.tsx         # Light / Dark mode
│   │   └── NotificationContext.tsx  # In-app notifications with browser push fallback
│   ├── services/
│   │   ├── storageAdapter.ts        # Unified storage layer (Firestore + LocalStorage failover)
│   │   ├── firebase.ts              # Firebase Client SDK initializer
│   │   ├── razorpayService.ts       # Razorpay sandbox & signature validator
│   │   └── emailService.ts          # EmailJS email dispatcher
│   ├── components/
│   │   ├── layout/                  # Navbar, Footer, MobileNav, DemoAccountBanner
│   │   ├── common/                  # ProductCard, MapLocationPicker, ImageLightbox
│   │   ├── checkout/                # RazorpayModal (Test mode sandbox)
│   │   └── admin/                   # AdminLayout
│   └── pages/
│       ├── Home.tsx                 # Striking hero, categories, trust metrics, service banner
│       ├── Shop.tsx                 # Search, category filter, price slider, sorting
│       ├── CategoryPage.tsx         # Dynamic category view (/category/:slug)
│       ├── ProductDetail.tsx        # Gallery, zoom, specs table, pincode checker, WhatsApp
│       ├── Cart.tsx                 # Line items, MOQ enforcement, coupon discount
│       ├── Checkout.tsx             # Address entry, OpenStreetMap Leaflet pin, payment
│       ├── Orders.tsx               # Order history, timeline progress, printable tax invoice
│       ├── ServiceBooking.tsx       # Purifier service form with Leaflet GPS coordinates
│       ├── Notifications.tsx        # Notification center
│       ├── Profile.tsx              # User profile, saved addresses, referral program
│       ├── dealer/                  # DealerLogin, DealerDashboard, DealerProducts, DealerOrders
│       └── admin/                   # AdminLogin, AdminDashboard, AdminOrders, AdminDealers, AdminProducts, AdminServices, AdminMarketing
├── workflows/                       # n8n and Make.com autonomous Instagram workflows
├── docker/                          # WAHA WhatsApp HTTP API Docker compose file
├── firestore.rules                  # Firestore security rules
└── vercel.json                      # Vercel serverless routes and SPA rewrites
```

---

## 📜 License & Compliance

Fine Nova is built for commercial reliability and compliance with Indian e-commerce standards, including 18% GST tax invoicing, BIS/ISO water purity standards, and secure digital payment processing.
