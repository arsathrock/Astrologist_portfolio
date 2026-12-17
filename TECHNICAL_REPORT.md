# Technical Architecture, Backend & Database Report
## Project: Sirumugai Sreepathi — Nakshatra & Navaratna Astrologer

**Document Date:** December 17, 2026  
**Project Owner:** `rafiibrahim818@gmail.com`  
**Brand / Subject:** Sirumugai Sreepathi (`Sirumugai, Coimbatore, Tamil Nadu`)  
**Consultation Desk:** `+91 98290 45108` · `desk@sirumugaisreepathi.in`  
**Development URL:** `https://ais-dev-rcupbhaznh3ce52e4s3zc5-575512672333.asia-southeast1.run.app`  
**Shared Preview URL:** `https://ais-pre-rcupbhaznh3ce52e4s3zc5-575512672333.asia-southeast1.run.app`  

---

## 1. Executive Summary & Backend Verdict

### Do You Actually Need a Backend or Database?
**No for the static portfolio showcase & direct WhatsApp consultation flow; YES if you want shared public client reviews, online slot booking, or an admin dashboard.**

An audit of the current React + Vite codebase confirms that the application is a **100% client-side Single-Page Application (SPA)** with no active backend server or cloud database:

1. **Consultation Booking & Service Enquiries (Currently Direct WhatsApp)**  
   All **Consult Now** and **Book Consultation** CTAs (`Navbar`, `StickyConversionBar`, `ConsultAndServicesSection`, and `YouTubeDiscussionsSection`) route directly to WhatsApp (`https://wa.me/919829045108?text=...`) via `buildWhatsAppConsultUrl` in `src/data/defaultData.ts`. No backend is needed for WhatsApp handoff, though a backend is required if you later enable automated time-slot locking or payments.
2. **Books & Signature Offerings (`SignatureOfferingsSection` in `src/components/AwardsAndBooks.tsx`)**  
   Currently rendered in a monochrome **Coming Soon** state driven by `comingSoon: true` on `BOOKS` (`sig-1`, `sig-2`, `sig-3`) in `src/data/defaultData.ts`, ready to scale per item when launched.
3. **Client Reviews (`UserReviewsSection` in `src/components/ReviewsAndCelebrities.tsx`)**  
   Currently reads/writes `UserReview[]` only in the visitor's own `localStorage` (`astro_portfolio_user_reviews_v1`), so reviews are invisible to other visitors. Additionally, every card exposes a public `Trash2` delete button (`handleDeleteReview`) with no moderation or admin authentication.

---

## 2. Feature Classification: Static vs. Backend-Required

### A. Features That Remain 100% Static (CDN)
These features read exclusively from `src/data/defaultData.ts` and static images in `public/assets/aistudio/` (68+ assets):

| Section / Component | File | Data Source |
|---|---|---|
| Sticky Navigation Bar, Logo Medallion & Mobile Side Drawer | `src/components/Navbar.tsx` | `DEFAULT_PROFILE`, `DEFAULT_ASSETS.brand_logo`, `buildWhatsAppConsultUrl` |
| Cosmic Hero Banner Slideshow (3 slides) | `src/components/HeroBanner.tsx` | `HERO_SLIDE_IMAGES`, `HERO_ROLE_LINE` |
| Media Spotlight Marquee (8 channels) & Quick Access | `src/components/MediaAndQuickAccess.tsx` | `MEDIA_SPOTLIGHT_NAMES`, `DEFAULT_ASSETS.media_logos` |
| About The Astrologer & 4-Stage Professional Journey | `src/components/AboutTimelineSection.tsx` | `DEFAULT_PROFILE`, `MILESTONES` (`Heritage`, `Music`, `Media`, `Service`) |
| Areas of Expertise (7 specialties) | `src/components/MetricsAndServices.tsx` | `AREAS_OF_EXPERTISE` |
| Television & YouTube Discussions (4 videos) | `src/components/PodcastsAndFaq.tsx` | `PODCASTS` + client-side YouTube `oembed` & iframe embed |
| Media, Social Service & Spiritual Recognition (6 awards + 19-photo archive) | `src/components/AwardsAndBooks.tsx` | `AWARDS`, `RECOGNITION_GALLERY_PHOTOS` |
| Chronological Life Timeline (12 milestones, 5 category filters) | `src/components/LifeTimelineSection.tsx` | `LIFE_TIMELINE` |
| Media Gallery Carousel & Lightbox (8 highlights) | `src/components/ReviewsAndCelebrities.tsx` | `CELEBRITY_MOMENTS`, `DEFAULT_ASSETS.celebrity_gallery` |
| Why Consult & Services Catalog (5 services, 3 categories, direct WhatsApp) | `src/components/MetricsAndServices.tsx` | `WHY_CONSULT_REASONS`, `SERVICES`, `buildWhatsAppConsultUrl` |
| Signature Offerings Showcase (3 cards, Coming Soon state) | `src/components/AwardsAndBooks.tsx` | `BOOKS` (`sig-1`, `sig-2`, `sig-3`) |
| FAQ Accordion (6 items), Footer & Sticky Conversion Bar | `src/components/PodcastsAndFaq.tsx`, `src/components/StickyConversionBar.tsx` | `FAQS`, `DEFAULT_PROFILE` |

### B. Features Requiring Backend & Database (When Scaling)
| Feature | Component(s) | Required Backend Capabilities |
|---|---|---|
| Shared Moderated Client Reviews | `UserReviewsSection` (`src/components/ReviewsAndCelebrities.tsx`) | Central DB storage, `pending` -> `approved` moderation workflow, remove public delete button |
| Automated Slot Booking Desk (Optional Upgrade) | Dormant `BookingModal` (`src/components/InteractiveModals.tsx`) | Persist `BookingRecord`, check `TIME_SLOTS` availability, prevent double-booking, send Email/WhatsApp notifications |
| Signature Offering Orders / Callbacks | `SignatureOfferingsSection` + dormant `BookOrderModal` | Capture requester name/phone when `comingSoon: false`, persist `offering_enquiries`, notify desk |
| Consultation Desk Admin Portal | New `/admin` route | Authenticated login (`rafiibrahim818@gmail.com` / desk staff) to approve/delete reviews, view leads, and manage slots |
| Client Session Lookup | Dormant `CustomerLoginModal` | OTP / Magic-Link auth so clients view past consultations and download Horoscope PDFs |

---

## 3. Current Frontend Architecture Audit

### Tech Stack (Verified from `package.json`)
- **UI & Build:** React `^19.0.1`, React DOM `^19.0.1`, TypeScript `^7.0.2`, Vite `^8.3.0`, `@vitejs/plugin-react` `^6.1.1`
- **Styling & Animation:** Tailwind CSS v4 (`@tailwindcss/vite` `^4.3.3`), `motion` `^12.23.24` (`MotionConfig` + `ScrollReveal`), `lucide-react` `^0.546.0`
- **Visual Theme (*Kanchipuram Silk & Bronze*):** Lotus Cream `#FDF9F5`, Soft Almond `#F4ECE2`, Temple Maroon `#6A1B29` (`#4E121D` hover), Temple Bronze `#A66E2E`, Subtle Saffron `#D97706`, Deep Cocoa `#241816`, Warm Gray `#6C5D58`; Fonts: `Playfair Display` & `Plus Jakarta Sans`
- **Pre-installed Backend-Ready Packages (Currently Unused):** `express` `^4.21.2`, `@types/express` `^4.17.21`, `dotenv` `^17.2.3`, `tsx` `^4.21.0`, `@google/genai` `^2.4.0`
- **Build Configuration (`vite.config.ts`):** Includes `copy-unbundled-src-assets` plugin to preserve `/src/assets` paths in `dist/` alongside `/public/assets/aistudio/`.
- **Metadata Hygiene Item:** `metadata.json` still lists `"name": "Acharya Lavbhushan — Vedic Astrology & Corporate Consultation"`. Update `metadata.json` to `"Sirumugai Sreepathi — Nakshatra & Navaratna Astrologer"` to match `index.html` and `DEFAULT_PROFILE`.

---

## 4. Minimum Recommended Architecture & Database Choice

### Minimum Viable Architecture
Keep the React/Vite SPA on a static CDN (`dist/`) and connect **only** shared reviews, optional slot bookings, offering callbacks, and admin moderation to a lightweight serverless/BaaS or single-process Express backend.

### Database & Stack Comparison

| Stack Option | Best For | Verdict for This Project |
|---|---|---|
| **Option A (Primary): Firebase (Firestore + Firebase Auth + Cloud Functions)** | Solo practitioner portfolios, zero server maintenance, real-time admin/review updates, generous free tier (50K reads / 20K writes/day, no sleep pause) | **Recommended.** Fastest path to production with strict Firestore security rules protecting client birth data. |
| **Option B (SQL Alternative): Express `server.ts` + PostgreSQL (Supabase / Cloud SQL + Drizzle ORM)** | Strict relational scheduling (`UNIQUE (booking_date, time_slot)`), SQL reporting, payment/invoice reconciliation | **Recommended if adding Razorpay payments & strict calendar locking**, especially since `express`, `tsx`, and `dotenv` are already in `package.json`. |
| **Option C: MongoDB Atlas + Custom Express API** | Flexible JSON document storage | Higher operational overhead than Firestore without built-in client auth/rules. |

---

## 5. Suggested Backend Architecture & Data Flow

```text
[ Visitor Browser: Sirumugai Sreepathi SPA (React 19 + Vite) ]
   │
   ├── Static Assets (CDN) ──► Hero, Bio, Awards, Timeline, Gallery, FAQs, Services
   ├── Direct WhatsApp Links ──► wa.me/919829045108 (Consult Now / Service CTAs)
   ├── YouTube oEmbed / Iframe ──► Direct public YouTube playback
   │
   └── Dynamic API / SDK Requests (HTTPS + Turnstile Captcha Token)
         │
         ▼
[ Backend Layer: Firebase Cloud Functions  OR  Express API (server.ts) ]
   ├── Zod Schema Validation + IP Rate Limiting
   ├── Slot Lock Verification (Prevents double-booking of 5 IST slots)
   │
   ├──► [ Database: Firestore (Option A) OR PostgreSQL (Option B) ]
   │       ├── bookings            (Private PII: write-only public, admin read/update)
   │       ├── offering_enquiries  (Private PII: write-only public, admin read/update)
   │       ├── client_reviews      (Public read WHERE status='approved', admin moderate)
   │       ├── blocked_slots       (Public read availability, admin write)
   │       └── admin_users         (RBAC allowlist for consultation desk)
   │
   └──► [ Notification Dispatcher ]
           ├── Email (Resend / Zoho SMTP) -> Client receipt + desk@sirumugaisreepathi.in
           └── WhatsApp Cloud API / Webhook -> Instant alert to +91 98290 45108
```

---

## 6. Recommended Folder Structure

### Option A (Firebase Serverless + React SPA)
```text
├── public/assets/aistudio/          # Existing optimized media assets
├── src/
│   ├── components/                  # Existing 13 UI modules
│   ├── data/defaultData.ts          # Static showcase data & WhatsApp URL helper
│   ├── types/portfolio.ts           # Shared TypeScript interfaces
│   ├── lib/firebase.ts              # NEW: Firebase App, Firestore & Auth init
│   ├── services/
│   │   ├── bookingService.ts        # NEW: Slot check + Cloud Function booking call
│   │   ├── enquiryService.ts        # NEW: Offering callback submission
│   │   └── reviewService.ts         # NEW: Approved reviews fetch + submission
│   └── pages/AdminDashboard.tsx     # NEW: Protected consultation desk view
├── functions/src/index.ts           # NEW: Cloud Functions (bookSlot, notifyDesk, moderate)
├── firestore.rules                  # NEW: Strict RBAC & PII protection rules
├── firebase.json
└── .env.example
```

### Option B (Unified Node/Express + PostgreSQL — Leverages Existing `express` & `tsx`)
```text
├── server.ts                        # NEW: Express entry point + Vite dev middleware / static dist
├── src/db/
│   ├── index.ts                     # NEW: pg Pool + Drizzle ORM connection
│   ├── schema.ts                    # NEW: bookings, offering_enquiries, client_reviews, blocked_slots
│   └── drizzle.config.ts
├── server/
│   ├── routes/
│   │   ├── public.ts                # /api/availability, /api/bookings, /api/enquiries, /api/reviews
│   │   └── admin.ts                 # /api/admin/* (bookings, reviews, blocked-slots)
│   ├── middleware/
│   │   ├── auth.ts                  # Admin session / Firebase ID token verification
│   │   └── rateLimit.ts             # Brute-force & spam throttling
│   └── services/notify.ts           # Resend/SMTP email + WhatsApp dispatch
└── .env.example
```

---

## 7. Complete API Specification

| Method & Route | Auth | Request Payload / Query | Response (`200` / `201`) |
|---|---|---|---|
| `GET /api/availability?date=2026-12-18` | Public | Query param `date` (`YYYY-MM-DD`) | `{ date, slots: [{ slot: "10:30 AM IST", available: true }, ...] }` |
| `POST /api/bookings` | Public + Captcha | `{ serviceId, mode, date, timeSlot, clientName, phone, email, birthDate, birthTime, birthPlace, notes, captchaToken }` | `{ id, referenceCode: "AST-482910", status: "pending", createdAt }` |
| `POST /api/enquiries` | Public + Captcha | `{ offeringId, clientName, phone, email?, notes?, captchaToken }` | `{ id, status: "new", message: "Callback scheduled" }` |
| `GET /api/reviews?limit=10&cursor=...` | Public | Pagination query | `{ averageRating: 4.9, totalCount: 42, items: UserReview[] }` |
| `POST /api/reviews` | Public + Captcha | `{ name, city?, topic?, rating (1..5), opinion (<=400), captchaToken }` | `{ id, status: "pending", message: "Submitted for review" }` |
| `GET /api/admin/bookings?status=pending` | Admin Bearer Token | Optional `status`, `date` filters | `{ items: BookingRecord[] }` |
| `PATCH /api/admin/bookings/:id` | Admin Bearer Token | `{ status: "confirmed" \| "completed" \| "cancelled", meetingLink? }` | Updated booking object |
| `GET /api/admin/reviews?status=pending` | Admin Bearer Token | Filter by moderation status | `{ items: ReviewAdminRecord[] }` |
| `PATCH /api/admin/reviews/:id` | Admin Bearer Token | `{ status: "approved" \| "rejected" }` | Updated review object |
| `DELETE /api/admin/reviews/:id` | Admin Bearer Token | Path `:id` | `{ deleted: true }` |
| `POST /api/admin/blocked-slots` | Admin Bearer Token | `{ date, timeSlot: string \| null, reason }` | Created block record |

---

## 8. Database Schema Specifications

### Option A: Cloud Firestore Collections (`sirumugai-sreepathi-prod`)

1. **`bookings/{bookingId}`**
   - `referenceCode`: `string` (`AST-XXXXXX`)
   - `serviceId`: `string` (`horoscope-consultation`, `life-guidance`, `traditional-horoscope-writing`, `gemstone-consultation`, `spiritual-guidance`)
   - `serviceTitle`: `string`
   - `category`: `'Horoscope & Life' | 'Gemstone' | 'Spiritual & Temple'`
   - `mode`: `'Video Call' | 'Voice Call' | 'In-Person'`
   - `date`: `string` (`YYYY-MM-DD`)
   - `timeSlot`: `string` (`10:30 AM IST` | `12:00 PM IST` | `04:00 PM IST` | `06:30 PM IST` | `08:00 PM IST`)
   - `clientName`, `phone`, `email`: `string`
   - `birthDate`, `birthTime`, `birthPlace`, `notes`: `string`
   - `status`: `'pending' | 'confirmed' | 'completed' | 'cancelled'`
   - `createdAt`, `updatedAt`: `timestamp`

2. **`slot_locks/{YYYY-MM-DD}_{slotSlug}`** *(Atomic double-booking prevention)*
   - `date`: `string`
   - `timeSlot`: `string`
   - `bookingId`: `string | null`
   - `blockedByAdmin`: `boolean`
   - `reason`: `string`

3. **`offering_enquiries/{enquiryId}`**
   - `offeringId`: `'sig-1' | 'sig-2' | 'sig-3'`
   - `offeringTitle`: `string`
   - `clientName`, `phone`, `email`, `notes`: `string`
   - `status`: `'new' | 'contacted' | 'closed'`
   - `createdAt`: `timestamp`

4. **`client_reviews/{reviewId}`**
   - `name`: `string`
   - `city`: `string | null`
   - `topic`: `string | null`
   - `rating`: `number` (`1..5`)
   - `opinion`: `string` (max 400 chars)
   - `status`: `'pending' | 'approved' | 'rejected'`
   - `createdAt`: `timestamp`
   - `moderatedAt`: `timestamp | null`

5. **`admin_users/{uid}`**
   - `email`: `string` (e.g., `rafiibrahim818@gmail.com`, `desk@sirumugaisreepathi.in`)
   - `role`: `'admin' | 'desk_staff'`

#### Firestore Security Rules Blueprint
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isDeskAdmin() {
      return request.auth != null &&
        exists(/databases/$(database)/documents/admin_users/$(request.auth.uid));
    }

    // Bookings & Enquiries: NEVER publicly readable (contains birth details & phone/email PII)
    // Creation routed via Cloud Function to enforce slot locks & captcha validation
    match /bookings/{id} {
      allow read, update, delete: if isDeskAdmin();
      allow create: if false;
    }

    match /offering_enquiries/{id} {
      allow read, update, delete: if isDeskAdmin();
      allow create: if false;
    }

    // Slot Availability: Safe public read (no PII), admin/server write
    match /slot_locks/{slotKey} {
      allow read: if true;
      allow write: if isDeskAdmin();
    }

    // Public Reviews: Visitors only read 'approved' reviews; public delete disabled
    match /client_reviews/{id} {
      allow read: if resource.data.status == 'approved' || isDeskAdmin();
      allow create: if false; // Routed through validated Cloud Function
      allow update, delete: if isDeskAdmin();
    }

    match /admin_users/{uid} {
      allow read: if request.auth != null && request.auth.uid == uid;
      allow write: if false;
    }
  }
}
```

### Option B: PostgreSQL Schema (If Choosing Supabase / Cloud SQL)
```sql
CREATE TYPE booking_status AS ENUM ('pending', 'confirmed', 'completed', 'cancelled');
CREATE TYPE review_status AS ENUM ('pending', 'approved', 'rejected');
CREATE TYPE enquiry_status AS ENUM ('new', 'contacted', 'closed');

CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_code VARCHAR(16) NOT NULL UNIQUE,
  service_id VARCHAR(64) NOT NULL,
  service_title VARCHAR(120) NOT NULL,
  category VARCHAR(48) NOT NULL,
  mode VARCHAR(24) NOT NULL,
  booking_date DATE NOT NULL,
  time_slot VARCHAR(24) NOT NULL,
  client_name VARCHAR(120) NOT NULL,
  phone VARCHAR(24) NOT NULL,
  email VARCHAR(160) NOT NULL,
  birth_date VARCHAR(32),
  birth_time VARCHAR(32),
  birth_place VARCHAR(120),
  notes TEXT,
  status booking_status NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Prevents two active bookings on the same date & time slot
CREATE UNIQUE INDEX uniq_active_slot
  ON bookings (booking_date, time_slot)
  WHERE status IN ('pending', 'confirmed');

CREATE TABLE blocked_slots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  block_date DATE NOT NULL,
  time_slot VARCHAR(24), -- NULL blocks entire day
  reason VARCHAR(200),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE offering_enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  offering_id VARCHAR(16) NOT NULL,
  offering_title VARCHAR(120) NOT NULL,
  client_name VARCHAR(120) NOT NULL,
  phone VARCHAR(24) NOT NULL,
  email VARCHAR(160),
  notes TEXT,
  status enquiry_status NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE client_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL,
  city VARCHAR(80),
  topic VARCHAR(80),
  rating SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  opinion VARCHAR(400) NOT NULL,
  status review_status NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  moderated_at TIMESTAMPTZ
);
```

---

## 9. Deployment, Cost & Scalability Plan

- **Deployment Target (Option A):** Firebase Hosting (CDN for `dist/`) + Cloud Functions (`asia-south1` Mumbai or `asia-southeast1` Singapore for low latency in Tamil Nadu) + Firestore (`asia-south1`).
- **Deployment Target (Option B):** Google Cloud Run (`asia-south1`) serving the single Express + `dist/` container + Cloud SQL (PostgreSQL Developer Edition) or Supabase.
- **Estimated Monthly Infrastructure Cost:** **₹0 / $0/month** under Firebase Spark/Blaze free quotas or Supabase/Cloud Run free tiers for up to ~20,000–50,000 monthly visitors and several hundred bookings/month. Only paid SMS/WhatsApp API messages (~₹0.12–₹0.80 per WhatsApp utility message in India) incur direct usage charges.
- **Scalability Bottlenecks & Mitigations:**
  1. Convert high-resolution PNG/JPEG files in `public/assets/aistudio/` to WebP/AVIF and enable `loading="lazy"` on below-the-fold sections (`MediaRecognitionSection`, `LifeTimelineSection`, `MediaGallerySection`) to cut mobile page weight by 60–75%.
  2. Cache `GET /api/reviews` for 5–10 minutes (`Cache-Control: public, max-age=300`) so read traffic scales at the CDN edge.

---

## 10. Security & Production Readiness Checklist

1. **Zero Public PII Exposure:** If enabling `BookingModal`, it collects sensitive personal details (`birthDate`, `birthTime`, `birthPlace`, `phone`, `email`). Never allow unauthenticated reads on `bookings` or `offering_enquiries`.
2. **Fix Client-Side Review Deletion:** Remove the public `Trash2` delete control from `src/components/ReviewsAndCelebrities.tsx` and move review deletion/approval strictly behind authenticated admin endpoints.
3. **Anti-Spam Protection:** Protect `POST /api/bookings`, `POST /api/enquiries`, and `POST /api/reviews` with Cloudflare Turnstile (or Google reCAPTCHA v3) plus per-IP rate limiting.
4. **Authoritative Server Data:** Validate `serviceId` and `offeringId` against server-side constants (`SERVICES`, `BOOKS`) rather than trusting client-supplied titles or prices.
5. **Secrets Management:** Store SMTP/Resend API keys, WhatsApp tokens, database URLs, and any future `@google/genai` keys exclusively in server environment variables (`.env` excluded from git, documented in `.env.example`)—never in `VITE_*` client variables.
6. **Sync Metadata:** Update `metadata.json` from `"Acharya Lavbhushan..."` to `"Sirumugai Sreepathi — Nakshatra & Navaratna Astrologer"`.

---

## 11. Implementation Roadmap (Phased Rollout)

- **Phase 1 — Shared Reviews & Moderation (1–2 Days):** Provision Firestore or PostgreSQL, deploy `/api/reviews`, wire `UserReviewsSection` to replace `localStorage`, and remove public delete access.
- **Phase 2 — Optional Automated Scheduling & Admin Panel (2–3 Days):** Enable `BookingModal` / `BookOrderModal` backend intake alongside WhatsApp, deploy `/api/bookings` + `/api/availability` + email alerts (`desk@sirumugaisreepathi.in`), and build a protected `/admin` dashboard.
- **Phase 3 — Client Portal, Payments & Automation (Optional Future):** Activate `CustomerLoginModal` with OTP login, integrate Razorpay/UPI for paid consultations and *Traditional Lifetime Horoscope Book* commissions (`comingSoon: false`), and sync confirmed sessions to Google Calendar.
