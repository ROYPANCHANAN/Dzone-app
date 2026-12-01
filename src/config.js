// ------------------------------------------------------------------
// Central, editable salon configuration.
// Every editable value (contact details, prices, hours, payment mode,
// AI mode, map, etc.) lives here. The .env file can override these.
// ------------------------------------------------------------------

const env = import.meta.env

const config = {
  salon: {
    name: 'Glamour World',
    subtitle: 'Unisex Salon & Beauty Spa',
    tagline: 'Discover your beauty',
    description:
      'Discover your beauty. Relax, refresh and experience luxury grooming and beauty treatments in a welcoming atmosphere.',
  },

  contact: {
    // WhatsApp number in international format WITHOUT '+' or spaces
    whatsappNumber: env.VITE_SALON_WHATSAPP || '919876543210',
    // Display phone (with + for tel: links)
    phone: env.VITE_SALON_PHONE || '+911234567890',
    email: env.VITE_SALON_EMAIL || 'hello@glamourworld.in',
    address:
      env.VITE_SALON_ADDRESS || '123 Luxury Lane, High Street, Your City, India',
    mapsQuery:
      env.VITE_SALON_MAPS_QUERY ||
      'Glamour World Unisex Salon and Beauty Spa',
    mapsEmbedUrl: '', // optional iframe embed URL, leave empty to use query link
  },

  hours: {
    // Thursday is always closed. Times are configurable by the owner.
    // Leave empty strings to render "Hours coming soon".
    openTime: '', // e.g. '09:30 AM'
    closeTime: '', // e.g. '08:00 PM'
    closedDays: [4], // 0=Sunday ... 6=Saturday (Thursday closed)
    labels: {
      0: 'Sunday',
      1: 'Monday',
      2: 'Tuesday',
      3: 'Wednesday',
      4: 'Thursday',
      5: 'Friday',
      6: 'Saturday',
    },
  },

  payment: {
    // PUBLIC key only. The secret key must never be exposed in frontend.
    razorpayKeyId: env.VITE_RAZORPAY_KEY_ID || 'rzp_test_xxxxxxxxxxxxxxxx',
    currency: 'INR',
    // 'full' | 'advance' | 'cash'
    defaultMode: 'advance',
    advancePercentage: 25,
    allowCashAtSalon: true,
  },

  api: {
    baseUrl: env.VITE_API_BASE_URL || 'http://localhost:5000/api',
    useMockApi: env.VITE_USE_MOCK_API !== 'false',
    useMockPayment: env.VITE_USE_MOCK_PAYMENT !== 'false',
    useMockAi: env.VITE_USE_MOCK_AI !== 'false',
  },

  // Base price / currency formatting helpers
  currencySymbol: '₹',
}

// ---------------------------------------------------------------
// Derived helpers
// ---------------------------------------------------------------
export function formatPrice(amount) {
  if (amount == null) return 'Price on request'
  return `${config.currencySymbol}${Number(amount).toLocaleString('en-IN')}`
}

export function whatsappLink(message) {
  const text = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${config.contact.whatsappNumber}${text}`
}

export function telLink() {
  return `tel:${config.contact.phone.replace(/[^+\d]/g, '')}`
}

export function mapsLink() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    config.contact.mapsQuery
  )}`
}

export function isTodayClosed() {
  const today = new Date().getDay()
  return config.hours.closedDays.includes(today)
}

export function todayLabel() {
  return config.hours.labels[new Date().getDay()]
}

export function openingHoursText() {
  const { openTime, closeTime } = config.hours
  if (!openTime || !closeTime) return 'Hours coming soon'
  return `${openTime} – ${closeTime}`
}

export default config
