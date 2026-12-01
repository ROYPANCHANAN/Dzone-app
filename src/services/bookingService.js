import config from '../config'
import { getService } from '../data/services'
import {
  apiCreateBooking,
  apiCheckAvailability,
  apiRescheduleBooking,
  apiCancelBooking,
} from './api'

const STORAGE_KEY = 'glamourworld_bookings'

// ------------------------------ Storage ------------------------------

function loadBookings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveBookings(bookings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings))
}

export function getAllBookings() {
  return loadBookings().sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
}

export function getBookingsByPhone(phone) {
  const key = phone.replace(/[^\d]/g, '')
  return loadBookings()
    .filter((b) => b.phone.replace(/[^\d]/g, '') === key)
    .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
}

// --------------------------- Slot generation ---------------------------

function toMinutes(time12) {
  const [time, meridiem] = time12.toUpperCase().trim().split(' ')
  let [h, m] = time.split(':').map(Number)
  if (meridiem === 'PM' && h !== 12) h += 12
  if (meridiem === 'AM' && h === 12) h = 0
  return h * 60 + (m || 0)
}

function to12h(mins) {
  let h = Math.floor(mins / 60)
  const m = mins % 60
  const meridiem = h >= 12 ? 'PM' : 'AM'
  h = h % 12 || 12
  return `${h}:${String(m).padStart(2, '0')} ${meridiem}`
}

// Demo fallback schedule used only when the owner has not configured
// specific opening times yet (see src/config.js).
const DEMO_OPEN = '10:00 AM'
const DEMO_CLOSE = '07:00 PM'

export function getAllTimeSlots() {
  const open = config.hours.openTime || DEMO_OPEN
  const close = config.hours.closeTime || DEMO_CLOSE
  const start = toMinutes(open)
  const end = toMinutes(close)
  const slots = []
  for (let t = start; t + 30 <= end; t += 30) slots.push(to12h(t))
  return slots
}

export function getBookableDates(days = 14) {
  const dates = []
  const today = new Date()
  for (let i = 0; i < days; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    if (config.hours.closedDays.includes(d.getDay())) continue
    dates.push(d)
  }
  return dates
}

export function formatDateKey(date) {
  const d = new Date(date)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function formatDateLong(date) {
  let d
  if (typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
    const [y, m, day] = date.split('-').map(Number)
    d = new Date(y, m - 1, day) // parse as local date to avoid timezone shift
  } else {
    d = new Date(date)
  }
  return d.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

// ------------------------ Availability checking ------------------------
// Prevents double-booking by removing slots that clash with an existing
// confirmed/pending appointment for the same date + staff.

function slotsClash(slotA, slotB, durationA, durationB) {
  const startA = toMinutes(slotA)
  const endA = startA + durationA
  const startB = toMinutes(slotB)
  const endB = startB + durationB
  return startA < endB && startB < endA
}

export async function getAvailableSlots(date, serviceId, staffId = 'any') {
  const service = getService(serviceId)
  const duration = service?.duration || 30
  const dateKey = formatDateKey(date)
  const existing = loadBookings().filter(
    (b) =>
      b.date === dateKey &&
      b.status !== 'cancelled' &&
      (staffId === 'any' || b.staffId === 'any' || b.staffId === staffId)
  )

  const available = getAllTimeSlots().filter((slot) => {
    return !existing.some((b) =>
      slotsClash(slot, b.time, duration, b.duration || 30)
    )
  })

  // Also ask the backend when configured.
  try {
    const res = await apiCheckAvailability({ date: dateKey, time: null, serviceId })
    if (res && Array.isArray(res.blockedSlots)) {
      return available.filter((s) => !res.blockedSlots.includes(s))
    }
  } catch {
    /* backend unavailable — fall back to local check */
  }
  return available
}

// --------------------------- Booking CRUD ------------------------------

export function generateBookingId() {
  const stamp = Date.now().toString(36).toUpperCase().slice(-6)
  return `GW-${stamp}`
}

export async function createBooking(input) {
  const service = getService(input.serviceId)
  const booking = {
    id: `bk_${Date.now()}`,
    bookingId: generateBookingId(),
    name: input.name,
    phone: input.phone,
    whatsapp: input.whatsapp || input.phone,
    email: input.email || '',
    categoryId: input.categoryId,
    categoryLabel: input.categoryLabel,
    serviceId: input.serviceId,
    serviceTitle: service?.title || input.serviceTitle,
    servicePrice: service?.price || input.price || 0,
    duration: service?.duration || 30,
    staffId: input.staffId || 'any',
    staffName: input.staffName || 'Any available stylist',
    date: formatDateKey(input.date),
    time: input.time,
    requests: input.requests || '',
    status: 'pending', // 'pending' | 'confirmed' | 'cancelled'
    paymentMode: input.paymentMode || null,
    amountPaid: input.amountPaid || 0,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  }

  const existing = loadBookings()
  const clash = existing.some(
    (b) =>
      b.date === booking.date &&
      b.time === booking.time &&
      b.status !== 'cancelled' &&
      (booking.staffId === 'any' || b.staffId === 'any' || b.staffId === booking.staffId)
  )
  if (clash) {
    throw new Error('That time slot was just booked. Please choose another slot.')
  }

  const res = await apiCreateBooking(booking)
  const finalBooking = res.booking || booking
  existing.push(finalBooking)
  saveBookings(existing)
  return finalBooking
}

export async function confirmBooking(id, payment = {}) {
  const bookings = loadBookings()
  const idx = bookings.findIndex((b) => b.id === id)
  if (idx === -1) throw new Error('Booking not found')
  bookings[idx] = {
    ...bookings[idx],
    status: 'confirmed',
    paymentMode: payment.mode || bookings[idx].paymentMode,
    amountPaid: payment.amount ?? bookings[idx].amountPaid,
    updatedAt: Date.now(),
  }
  saveBookings(bookings)
  return bookings[idx]
}

export async function rescheduleBooking(id, { date, time }) {
  const res = await apiRescheduleBooking(id, { date, time })
  if (!res.success) throw new Error('Could not reschedule booking')
  const bookings = loadBookings()
  const idx = bookings.findIndex((b) => b.id === id)
  if (idx === -1) throw new Error('Booking not found')
  bookings[idx] = {
    ...bookings[idx],
    date: formatDateKey(date),
    time,
    updatedAt: Date.now(),
  }
  saveBookings(bookings)
  return bookings[idx]
}

export async function cancelBooking(id) {
  const res = await apiCancelBooking(id)
  if (!res.success) throw new Error('Could not cancel booking')
  const bookings = loadBookings()
  const idx = bookings.findIndex((b) => b.id === id)
  if (idx === -1) throw new Error('Booking not found')
  bookings[idx] = { ...bookings[idx], status: 'cancelled', updatedAt: Date.now() }
  saveBookings(bookings)
  return bookings[idx]
}

export function getBooking(id) {
  return loadBookings().find((b) => b.id === id || b.bookingId === id)
}
