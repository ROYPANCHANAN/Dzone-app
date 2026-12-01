import { createContext, useContext, useMemo, useState, useCallback } from 'react'
import {
  createBooking,
  confirmBooking,
  rescheduleBooking,
  cancelBooking,
  getAllBookings,
} from '../services/bookingService'

const BookingContext = createContext(null)

const EMPTY_DRAFT = {
  name: '',
  phone: '',
  whatsapp: '',
  email: '',
  categoryId: '',
  categoryLabel: '',
  serviceId: '',
  staffId: 'any',
  staffName: 'Any available stylist',
  date: '',
  time: '',
  requests: '',
}

export function BookingProvider({ children }) {
  const [draft, setDraft] = useState(EMPTY_DRAFT)
  const [lastBooking, setLastBooking] = useState(null)
  const [bookings, setBookings] = useState(getAllBookings())

  const updateDraft = useCallback((patch) => {
    setDraft((prev) => ({ ...prev, ...patch }))
  }, [])

  const resetDraft = useCallback(() => {
    setDraft(EMPTY_DRAFT)
  }, [])

  const refreshBookings = useCallback(() => {
    setBookings(getAllBookings())
  }, [])

  const submitBooking = useCallback(async (input) => {
    const booking = await createBooking(input)
    setLastBooking(booking)
    refreshBookings()
    return booking
  }, [refreshBookings])

  const confirm = useCallback(async (id, payment) => {
    const booking = await confirmBooking(id, payment)
    setLastBooking(booking)
    refreshBookings()
    return booking
  }, [refreshBookings])

  const reschedule = useCallback(async (id, payload) => {
    const booking = await rescheduleBooking(id, payload)
    refreshBookings()
    return booking
  }, [refreshBookings])

  const cancel = useCallback(async (id) => {
    const booking = await cancelBooking(id)
    refreshBookings()
    return booking
  }, [refreshBookings])

  const value = useMemo(
    () => ({
      draft,
      updateDraft,
      resetDraft,
      lastBooking,
      setLastBooking,
      bookings,
      refreshBookings,
      submitBooking,
      confirm,
      reschedule,
      cancel,
    }),
    [
      draft,
      updateDraft,
      resetDraft,
      lastBooking,
      bookings,
      refreshBookings,
      submitBooking,
      confirm,
      reschedule,
      cancel,
    ]
  )

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}

export function useBooking() {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBooking must be used within a BookingProvider')
  return ctx
}
