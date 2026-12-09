# CampusCart

A peer-to-peer student second-hand marketplace built with **Next.js 16 (App Router, Cache Components, Turbopack)**, **React 19**, **Tailwind CSS v4**, and **MongoDB / Mongoose**.

Designed in a **Warm Editorial Campus** system (`#fbf8f3` warm alabaster, `#1e1b18` charcoal ink, `#b84a2e` burnt terracotta, `#e69f2c` marigold amber; `Fraunces` display, `Plus Jakarta Sans` UI, and `JetBrains Mono` accents), CampusCart helps students buy, sell, give away, and swap textbooks, electronics, dorm furniture, stationery, and everyday campus essentials directly on campus with zero commission.

---

## Key Features

### Discovery & Storefront (`/`, `/marketplace`, `/product/[id]`, `/seller/[id]`)
- **Warm Editorial Home Bento**: Asymmetric editorial hero with search bar, trending quick-searches, live campus metrics, bento preview collage, photo-backed category cards, **Fresh on campus** listings, **Free & swap** spotlight, and 3-step handover guide.
- **Marketplace Browser (`/marketplace`)**: URL-driven search, multi-facet sidebar filters (category, dynamically discovered pickup locations such as hostels/library/gates, condition checkboxes, and min/max `₹` price range), sorting (`newest`, `price_asc`, `price_desc`, `relevance`), pagination, and **Save this search**.
- **Product Detail Page (`/product/[id]`)**: Multi-photo `ImageGallery` with arrow controls and thumbnail switching, condition/availability/type badges, pickup location metadata, `SellerCard` with contact preference, favourite toggle, enquiry & offer form, QR code share modal (`qrcode-generator` SVG + link copy + PNG download + Web Share), and similar category recommendations.
- **Public Seller Storefront (`/seller/[id]`)**: Shows a seller's preferred contact method, active listings, and past/sold listing history.

### Listings, Studio Photos & AI Assist (`/create-listing`, `/edit-listing/[id]`)
- **Flexible Listing Types**: Supports `For Sale` (with `₹` pricing), `Free` (`₹0`), and `Exchange` (swap description).
- **Hybrid Image Uploader (`ImageUploader`)**: Upload up to 5 photos (JPG/PNG/WebP, max 5 MB) directly to **Cloudinary** via `/api/uploads`, or choose from the built-in **CampusCart studio product gallery** (`public/images/products/*.jpg`) with one click.
- **Optional AI Listing Assist (`/api/listings/assist`)**: Signed-in sellers can generate item descriptions or auto-suggest categories via **OpenRouter** (`Generate with AI` / `AI suggest`); automatically disables cleanly when `OPENROUTER_API_KEY` is unset.

### Accounts, Shortlist, Enquiries & Seller Dashboard
- **Session Auth (`/login`, `/signup`)**: Email/password accounts with `scrypt` password hashing (`node:crypto`) and HTTP-only HMAC-signed `cc_session` cookies (30-day expiry) validated in `src/proxy.js` and server session helpers.
- **Buyer Shortlist & Inbox (`/favorites`, `/enquiries`)**: Account-scoped saved listings and outgoing buyer enquiries showing status (`Pending`, `Accepted`, `Rejected`, `Closed`), offer amount, seller responses, and unread navbar notification badges (`/api/notifications`).
- **Seller Workspace (`/dashboard/*`)**:
  - `/dashboard` — summary metrics and recent listings/enquiries
  - `/dashboard/listings` — update availability (`Available` / `Reserved` / `Sold` terminal state), edit, deactivate/reactivate, or delete listings
  - `/dashboard/enquiries` & `/dashboard/offers` — review buyer messages and price offers, accept/reject/close with confirmation modals, and attach response notes
  - `/dashboard/searches` — track saved searches with live match and unseen-match badges

---

## Curated Product Photos & Demo Fallback

CampusCart ships with 10 curated studio photographs in `public/images/products/` (`hero-campus.jpg`, `macbook-laptop.jpg`, `headphones-audio.jpg`, `scientific-calculator.jpg`, `textbook-stack.jpg`, `study-chair-desk.jpg`, `brass-desk-lamp.jpg`, `stationery-kit.jpg`, `campus-bicycle.jpg`, `ceramic-kettle-dorm.jpg`) wired through:

- `src/lib/curated-photos.js` — client-safe image list, category cover mapping, and title/category photo matcher.
- `src/lib/sample-catalog.js` — 9-item curated campus catalog across all 5 categories (`Books`, `Electronics`, `Furniture`, `Stationery`, `Other`) and 4 demo sellers.
- **Automatic Preview Mode**: When `MONGODB_URI` is not configured, public read helpers in `src/lib/data.js` serve the curated catalog with full search, filter, sort, and pagination support so the UI previews and builds cleanly out of the box.
- **MongoDB Seeding & Photo Refresh (`scripts/seed-products.mjs`)**: Once `MONGODB_URI` is configured in `.env.local`, use:
  - `npm run seed` — seeds the 4 demo student accounts (password: `CampusCart@2026`) and 9 curated listings (`--reset` updates existing seeded records).
  - `npm run refresh-photos` — updates existing listings in MongoDB to use matching curated `/images/products/*.jpg` photos based on item name and category.

---

## Tech Stack

- **Framework**: Next.js `16.4.5` (`cacheComponents`, `partialPrefetching`, Turbopack)
- **UI**: React `19.3.0`, Tailwind CSS `v4`, Lucide React, Sonner toasts
- **Database**: MongoDB with Mongoose `9`
- **Validation & Forms**: React Hook Form `7`, `@hookform/resolvers`, Zod `v4`
- **Media & Sharing**: Cloudinary (`cloudinary`), `qrcode-generator`
- **AI Assist (Optional)**: OpenRouter API

---

## Project Layout

```text
CampusCart-next.js/
├── public/
│   ├── images/products/        # 10 curated warm-editorial product & hero photos
│   ├── icon-192.png, icon-512.png, og.png
├── scripts/
│   └── seed-products.mjs       # Idempotent MongoDB seeder & --refresh-photos CLI
└── src/
    ├── app/
    │   ├── (marketplace)/      # /, /marketplace, /product/[id], /seller/[id], /favorites, /enquiries
    │   ├── dashboard/          # /dashboard, /listings, /enquiries, /offers, /searches
    │   ├── create-listing/, edit-listing/[id]/
    │   ├── login/, signup/, privacy/, terms/
    │   └── api/                # REST Route Handlers (auth, listings, enquiries, favorites, notifications, saved-searches, uploads, dashboard, health)
    ├── components/
    │   ├── auth/               # AuthForm
    │   ├── common/             # Badge, Breadcrumb, Button, Checkbox, EmptyState, IconButton, Input, Modal, Radio, SectionHeading, Select, Skeleton, Textarea
    │   ├── dashboard/          # DashboardNav, EnquiryActions, EnquiryList, ListingActions, MarkAllSeenButton, SavedSearchCard
    │   ├── home/               # HeroSection, CategorySection, HowItWorks, CtaBanner
    │   ├── layout/             # Navbar, SiteHeader, Footer, PageContainer
    │   ├── listings/           # ListingForm, ImageUploader
    │   ├── marketplace/        # ListingCard, ListingGrid, MarketplaceBrowser, ImageGallery, SellerCard, EnquiryForm, FavoriteButton, FavoriteCard, ShareListingButton, SaveSearchButton, Pagination, PriceDisplay, Badges
    │   └── notifications/      # MarkAllSeenOnMount
    ├── config/site.js          # Public site metadata, URL, repository & issue links
    ├── lib/                    # mongodb, data, curated-photos, sample-catalog, session, session-token, password, rate-limit, cloudinary, openrouter, serializers, validation/
    ├── models/                 # Mongoose schemas (Listing, Seller, Enquiry, Favorite, Notification, SavedSearch)
    ├── services/               # Business logic layer used by API routes & data readers
    └── proxy.js                # Auth redirect guard for protected & auth routes
```

---

## API Routes

| Route | Methods | Notes |
| --- | --- | --- |
| `/api/health` | `GET` | Reports API and MongoDB connection status |
| `/api/auth/signup`, `/login`, `/logout`, `/me` | `POST` / `GET` | Account registration, sign-in, sign-out, and current user |
| `/api/listings` | `GET`, `POST` | Search/filter/paginate live listings; create listing (auth) |
| `/api/listings/[id]` | `GET`, `PUT`, `DELETE` | Listing detail; owner update & cascading delete |
| `/api/listings/[id]/status` | `PATCH` | Transition status (`Available`, `Reserved`, `Sold`) |
| `/api/listings/[id]/deactivate`, `/reactivate` | `PATCH` | Hide or restore a listing without deleting |
| `/api/listings/[id]/similar` | `GET` | Similar active listings in the same category |
| `/api/listings/assist` | `POST` | AI description / category suggestion via OpenRouter (auth) |
| `/api/enquiries`, `/api/enquiries/[id]` | `GET`, `POST`, `PATCH` | Seller inbox & `GET ?sent=true` buyer inbox; create & respond to enquiries |
| `/api/favorites`, `/api/favorites/[listingId]` | `GET`, `POST`, `DELETE` | Account-scoped saved listings |
| `/api/notifications`, `/[id]/seen`, `/seen` | `GET`, `POST` | Unread enquiry response notifications |
| `/api/saved-searches`, `/[id]`, `/seen` | `GET`, `POST`, `DELETE` | Saved marketplace filter alerts & unseen match counters |
| `/api/dashboard` | `GET` | Seller workspace snapshot and metrics |
| `/api/uploads` | `POST` | Upload up to 5 images to Cloudinary (auth) |

All API mutations validate input with Zod and return structured `{ success: false, message, code, errors? }` payloads on error.

---

## Environment Variables

Copy `.env.example` to `.env.local`:

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_APP_URL` | Yes | Public origin for canonical metadata, QR links, sitemap, and robots (`http://localhost:3000` locally) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | No | Optional support email shown in the footer and legal pages |
| `SESSION_SECRET` | Yes in prod | Signs HTTP-only `cc_session` cookies (app refuses to start in production without it) |
| `MONGODB_URI` | For DB | MongoDB Atlas or local connection string (omit for local catalog preview mode) |
| `MONGODB_DB` | No | Database name (defaults to `campus_cart`) |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | For uploads | Enables Cloudinary photo uploads in `/api/uploads` (returns `503` with a clear message if unset) |
| `OPENROUTER_API_KEY` | Optional | Enables AI listing assist buttons |
| `OPENROUTER_MODEL` | Optional | OpenRouter model ID (defaults to `baidu/ernie-5.5-flash-preview:free`) |

Never commit `.env.local` or real credentials.

---

## Getting Started & Scripts

```bash
npm install
cp .env.example .env.local   # fill in MONGODB_URI & SESSION_SECRET
npm run seed                 # optional: seed demo sellers & 9 curated listings
npm run dev
```

| Script | Command | Description |
| --- | --- | --- |
| `npm run dev` | `next dev` | Start Next.js development server |
| `npm run build` | `next build` | Build production bundle |
| `npm run start` | `next start` | Serve production build |
| `npm run lint` | `eslint` | Run ESLint |
| `npm run seed` | `node scripts/seed-products.mjs` | Seed demo sellers and curated listings into MongoDB |
| `npm run refresh-photos` | `node scripts/seed-products.mjs --refresh-photos` | Update existing MongoDB listing photos to matching curated assets |

---

## Operational Notes

- **No Payment Processing**: Buyers and sellers coordinate handover and payment directly on campus.
- **Rate Limiting**: Signup (`10/hour` per IP) and login (`15 per 15 minutes` per IP) use an in-memory fixed-window limiter keying on `x-vercel-forwarded-for`, `x-forwarded-for`, or `x-real-ip` (per-instance; swap to Redis/Upstash for multi-instance global enforcement).
- **In-App Notifications**: Seller responses to enquiries generate in-app notifications for signed-in buyer accounts; guest buyers view updates directly on the listing page.
