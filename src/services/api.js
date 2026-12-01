import axios from 'axios'
import config, { isTodayClosed, openingHoursText } from '../config'
import { getService, services, categories } from '../data/services'

// ------------------------------------------------------------------
// API layer. In demo/mock mode all calls resolve locally so the app
// runs without a backend. Set VITE_USE_MOCK_* to false and provide a
// backend at VITE_API_BASE_URL to switch to real endpoints.
// ------------------------------------------------------------------

const http = axios.create({
  baseURL: config.api.baseUrl,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms))

// ---------------------------- Bookings ----------------------------

export async function apiCreateBooking(payload) {
  if (config.api.useMockApi) {
    await delay()
    return { success: true, booking: payload }
  }
  const { data } = await http.post('/bookings', payload)
  return data
}

export async function apiCheckAvailability({ date, time, serviceId }) {
  if (config.api.useMockApi) {
    await delay(250)
    return { available: true }
  }
  const { data } = await http.post('/bookings/availability', { date, time, serviceId })
  return data
}

export async function apiRescheduleBooking(bookingId, { date, time }) {
  if (config.api.useMockApi) {
    await delay()
    return { success: true }
  }
  const { data } = await http.patch(`/bookings/${bookingId}`, { date, time })
  return data
}

export async function apiCancelBooking(bookingId) {
  if (config.api.useMockApi) {
    await delay()
    return { success: true }
  }
  const { data } = await http.patch(`/bookings/${bookingId}/cancel`)
  return data
}

// ---------------------------- Enquiries ---------------------------

export async function apiSendEnquiry(payload) {
  if (config.api.useMockApi) {
    await delay()
    return { success: true }
  }
  const { data } = await http.post('/contact', payload)
  return data
}

// ---------------------------- AI Chat -----------------------------

const priceOf = (id) => getService(id)?.price

const HELP_REPLIES = {
  greeting:
    "Welcome to Glamour World! ✨ How can we help you look and feel your best today?",
  hours: `We're open Sunday to Wednesday and Friday to Saturday${openingHoursText() !== 'Hours coming soon' ? `, ${openingHoursText()}` : ''}. Thursday we are closed.`,
  thursday: 'Yes — Glamour World is closed every Thursday. You can book any other day of the week.',
  contact:
    `You can reach us on WhatsApp or by phone at ${config.contact.phone}. We're also available via email at ${config.contact.email}.`,
  address: `You'll find us at ${config.contact.address}.`,
  booking:
    'You can book an appointment right here in the app — head to the Booking page, pick your service, date and time slot.',
}

// Lightweight rule-based brain used when no AI backend is configured.
function localAI(message) {
  const m = message.toLowerCase()

  if (/^(hi|hello|hey|hii|namaste)\b/.test(m)) return HELP_REPLIES.greeting
  if (/thank|thanks/.test(m))
    return "You're most welcome! 💕 We can't wait to welcome you to Glamour World."
  if (/closed|close|thursday|thu/.test(m)) return HELP_REPLIES.thursday
  if (/hour|open|timing|time\b|when/.test(m)) return HELP_REPLIES.hours
  if (/contact|phone|call|number|whatsapp|reach/.test(m)) return HELP_REPLIES.contact
  if (/address|location|where|map|direction/.test(m)) return HELP_REPLIES.address
  if (/book|appointment|slot|available|schedule/.test(m)) return HELP_REPLIES.booking

  if (/price|cost|charge|rate|how much/.test(m)) {
    const svc = services.find((s) => m.includes(s.title.toLowerCase()))
    if (svc)
      return `${svc.title} starts at ₹${svc.price} for approximately ${svc.duration} minutes. Would you like to book it?`
    const names = services.map((s) => s.title).join(', ')
    return `Prices vary by service. Tell me the service you're interested in — we offer: ${names}.`
  }

  if (/hair|haircut|styl|colour|color/.test(m))
    return 'We offer cuts, styling, coloring, highlights, smoothening, hair spa and treatments for both men and women. Which one can I help you book?'
  if (/facial|skin|cleanup|makeup|bridal|threading|wax/.test(m))
    return 'Our beauty menu includes facials, cleanups, skin care, makeup, bridal & party makeup, threading and waxing. Want me to help you book one?'
  if (/massage|spa|relax|wellness|foot|head/.test(m))
    return 'For total relaxation we offer body massage, head massage, foot spa, relaxation therapy and body care. Shall I help you pick one?'
  if (/beard|shav|groom/.test(m))
    return "We specialise in beard styling, classic shaves and complete men's & women's grooming packages."

  const cat = categories.find((c) => m.includes(c.label.toLowerCase()))
  if (cat) {
    const list = services
      .filter((s) => s.category === cat.id)
      .map((s) => s.title)
      .join(', ')
    return `${cat.label} include: ${list}. Would you like to book one?`
  }

  return (
    "I can help with our services, prices, opening hours and booking. Ask me about haircuts, facials, spa treatments or how to book an appointment. 💆‍♀️"
  )
}

export async function askAI(message) {
  if (config.api.useMockAi) {
    await delay(600)
    return { reply: localAI(message) }
  }
  try {
    const { data } = await http.post('/ai/chat', { message })
    return { reply: data.reply }
  } catch {
    // Graceful fallback if the AI backend is unreachable.
    return { reply: localAI(message) }
  }
}

export default http
