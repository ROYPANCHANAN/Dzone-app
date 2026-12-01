# Glamour World — Dzone-app

A premium, mobile-first salon & beauty spa web/mobile app for **Glamour World – Unisex Salon and Beauty Spa**, built with React + Vite, React-Bootstrap, Bootstrap 5, React Icons, Framer Motion and Axios. Capacitor-ready for Android.

> **Brand:** Glamour World · **Subtitle:** Unisex Salon and Beauty Spa

---

## ✨ Features

- Luxury dark theme with pink & gold gradients, glassmorphism and elegant serif headings
- Sticky transparent navbar with scroll effect, mobile menu, WhatsApp & call buttons
- Full-screen animated hero with floating cards
- About, Services (4 categories), Service details, Gallery with lightbox & category filter
- Online slot booking with availability (Thursday closed), double-booking prevention, booking ID
- Razorpay-ready secure payment flow (advance / full / cash) — orders & verification on the backend
- Floating AI chatbot with quick replies (rule-based demo, backend-ready)
- Opening hours section with Thursday-closed badge & "today" highlight
- Beauty Journal (blog) with detail pages
- Reviews with ratings + ranking/recognition highlights (sample testimonials)
- Contact section with form, map and WhatsApp/phone links
- Fixed mobile bottom navigation, splash screen, back-to-top
- Customer profile & "My Bookings" (reschedule / cancel)
- **No footer** — the bottom navigation is the primary mobile navigation

---

## 🛠 Tech Stack

React · Vite · React-Bootstrap · Bootstrap 5 · React Icons · React Router DOM · Framer Motion · Axios · Capacitor (Android)

No Tailwind, no TypeScript.

---

## 🚀 Run in VS Code

```bash
npm install
npm run dev
```

Open the printed local URL (default `http://localhost:5173`) in a browser.

### Production build

```bash
npm run build
npm run preview
```

---

## ⚙️ Configuration

All editable values live in two places:

1. **`src/config.js`** — salon name, contact (phone / WhatsApp / email / address), opening times, payment mode, API base URL, mock-mode flags.
2. **`.env`** — optional environment overrides. Copy `.env.example` to `.env` and edit:

```bash
VITE_SALON_PHONE=+911234567890
VITE_SALON_WHATSAPP=919876543210
VITE_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxxxxx
VITE_API_BASE_URL=http://localhost:5000/api
VITE_USE_MOCK_API=true
VITE_USE_MOCK_PAYMENT=true
VITE_USE_MOCK_AI=true
```

> **Opening times** are intentionally left unset (`''`) in `src/config.js` until the salon owner provides them — the UI renders "Hours coming soon". Thursday is always closed.

---

## 💳 Razorpay Payment

The app is **Razorpay-ready** and, by default, runs in **mock payment mode** so it works without a live account.

To go live:

1. Set `VITE_USE_MOCK_PAYMENT=false`.
2. Set `VITE_RAZORPAY_KEY_ID` to your **public** key.
3. Implement two backend endpoints (see `src/services/paymentService.js`):
   - `POST /payments/create-order` — create the order with your **secret** key (never in the frontend).
   - `POST /payments/verify` — verify the Razorpay signature on the server.

Bookings are only marked **confirmed** after payment verification succeeds.

---

## 🤖 AI Chatbot

The floating chatbot uses a local rule-based brain in mock mode (`VITE_USE_MOCK_AI=true`). To connect a real AI backend, set `VITE_USE_MOCK_AI=false` and implement `POST /ai/chat` (see `src/services/api.js`). Never expose AI API keys in the frontend.

---

## 📱 Prepare for Android (Capacitor)

```bash
npm run build
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap add android
npx cap sync android
npx cap open android
```

Then build/run from **Android Studio**. `capacitor.config.json` is already included (`appId: com.glamourworld.dzoneapp`, `webDir: dist`).

---

## 📂 Project Structure

```
dzone-app/
├── public/            # logo.svg, favicon.svg, images
├── src/
│   ├── components/    # reusable UI components
│   ├── pages/         # route pages
│   ├── context/       # BookingContext (booking state)
│   ├── data/          # services, gallery, blogs, reviews (demo data)
│   ├── services/      # api, bookingService, paymentService
│   ├── config.js      # central editable configuration
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── capacitor.config.json
├── .env.example
└── package.json
```

---

## 📝 Notes

- Prices, staff, hours, images and contact details are **demo data** — replace them with the salon's real information.
- Reviews are clearly-labelled **sample testimonials** (no invented ratings/awards).
- Bookings are persisted in `localStorage` in mock mode; wire `src/services/api.js` + `bookingService.js` to a real backend for production.
