import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Modal from 'react-bootstrap/Modal'
import Alert from 'react-bootstrap/Alert'
import {
  FaCalendarAlt,
  FaClock,
  FaCut,
  FaTrash,
  FaExchangeAlt,
  FaPlus,
  FaSpinner,
} from 'react-icons/fa'
import { useBooking } from '../context/BookingContext.jsx'
import { getBookableDates, getAvailableSlots, formatDateKey, formatDateLong } from '../services/bookingService.js'
import { formatPrice } from '../config.js'

export default function MyBookingsPage() {
  const { bookings, refreshBookings, reschedule, cancel } = useBooking()
  const [target, setTarget] = useState(null)
  const [newDate, setNewDate] = useState('')
  const [newTime, setNewTime] = useState('')
  const [slots, setSlots] = useState([])
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  const dates = getBookableDates(21)

  useEffect(() => {
    refreshBookings()
  }, [refreshBookings])

  useEffect(() => {
    if (!target || !newDate) {
      setSlots([])
      return
    }
    let cancelled = false
    setLoading(true)
    getAvailableSlots(newDate, target.serviceId, target.staffId)
      .then((s) => !cancelled && setSlots(s))
      .catch(() => !cancelled && setSlots([]))
      .finally(() => !cancelled && setLoading(false))
    return () => {
      cancelled = true
    }
  }, [newDate, target])

  const openReschedule = (b) => {
    setTarget(b)
    setNewDate('')
    setNewTime('')
    setSlots([])
    setMsg('')
  }

  const doReschedule = async () => {
    if (!newDate || !newTime) return
    setBusy(true)
    setMsg('')
    try {
      await reschedule(target.id, { date: newDate, time: newTime })
      setMsg('Booking rescheduled successfully.')
      setTimeout(() => setTarget(null), 1200)
    } catch (e) {
      setMsg(e.message || 'Could not reschedule.')
    } finally {
      setBusy(false)
    }
  }

  const doCancel = async (b) => {
    if (!window.confirm(`Cancel booking ${b.bookingId} for ${b.serviceTitle}?`)) return
    setBusy(true)
    setMsg('')
    try {
      await cancel(b.id)
      setMsg('Booking cancelled.')
    } catch (e) {
      setMsg(e.message || 'Could not cancel.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <h1>
            My <span className="text-gold">Bookings</span>
          </h1>
          <p>View, reschedule or cancel your appointments.</p>
        </div>
      </div>

      <div className="container container-tight">
        {msg && (
          <Alert variant={msg.includes('success') || msg.includes('rescheduled') || msg.includes('cancelled') ? 'success' : 'danger'}>
            {msg}
          </Alert>
        )}

        {bookings.length === 0 ? (
          <div className="glass text-center p-5">
            <FaCalendarAlt className="text-gold" size={44} />
            <h4 className="mt-3">No bookings yet</h4>
            <p className="text-muted">Book your first appointment and enjoy the Glamour World experience.</p>
            <Link to="/booking" className="btn btn-gold">
              <FaPlus className="me-2" /> Book Now
            </Link>
          </div>
        ) : (
          bookings.map((b, i) => (
            <motion.div
              key={b.id}
              className="booking-item"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
            >
              <div className="head">
                <span className="bid">#{b.bookingId}</span>
                <span className={`booking-badge ${b.status}`}>{b.status}</span>
              </div>
              <div className="meta">
                <span>
                  <FaCut className="me-2 text-rose" /> {b.serviceTitle} · {formatPrice(b.servicePrice)}
                </span>
                <span>
                  <FaCalendarAlt className="me-2 text-gold" /> {formatDateLong(b.date)}
                </span>
                <span>
                  <FaClock className="me-2 text-gold" /> {b.time} · {b.staffName}
                </span>
                {b.paymentMode && (
                  <span style={{ color: 'var(--gold)' }}>
                    {b.paymentMode === 'cash'
                      ? 'Pay at salon'
                      : `Paid ${formatPrice(b.amountPaid)} (${b.paymentMode})`}
                  </span>
                )}
              </div>

              {b.status !== 'cancelled' && (
                <div className="d-flex gap-2 mt-3 flex-wrap">
                  <button className="btn btn-outline-gold btn-sm" onClick={() => openReschedule(b)}>
                    <FaExchangeAlt className="me-1" /> Reschedule
                  </button>
                  <button className="btn btn-ghost btn-sm text-danger" onClick={() => doCancel(b)}>
                    <FaTrash className="me-1" /> Cancel
                  </button>
                </div>
              )}
            </motion.div>
          ))
        )}
      </div>

      <Modal show={!!target} onHide={() => setTarget(null)} centered contentClassName="bg-dark">
        <Modal.Header closeButton closeVariant="white" style={{ borderColor: 'rgba(255,255,255,0.12)' }}>
          <Modal.Title className="text-white">Reschedule Appointment</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {msg && <Alert variant="info">{msg}</Alert>}
          <div className="mb-3">
            <label className="form-label text-white-50">Choose a new date</label>
            <div className="date-grid">
              {dates.map((d) => {
                const key = formatDateKey(d)
                return (
                  <button
                    type="button"
                    key={key}
                    className={`date-btn ${newDate === key ? 'selected' : ''}`}
                    onClick={() => {
                      setNewDate(key)
                      setNewTime('')
                    }}
                  >
                    <span className="d d-block">
                      {d.toLocaleDateString('en-IN', { weekday: 'short' })}
                    </span>
                    {d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <label className="form-label text-white-50">Choose a new time slot</label>
            {loading ? (
              <div className="text-muted py-2">
                <FaSpinner className="spin me-2" /> Loading…
              </div>
            ) : slots.length === 0 ? (
              <div className="text-muted py-2">
                {newDate ? 'No slots available.' : 'Select a date to see slots.'}
              </div>
            ) : (
              <div className="slot-grid">
                {slots.map((slot) => (
                  <button
                    type="button"
                    key={slot}
                    className={`slot-btn ${newTime === slot ? 'selected' : ''}`}
                    onClick={() => setNewTime(slot)}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            )}
          </div>
        </Modal.Body>
        <Modal.Footer style={{ borderColor: 'rgba(255,255,255,0.12)' }}>
          <button className="btn btn-ghost" onClick={() => setTarget(null)}>Close</button>
          <button className="btn btn-gold" onClick={doReschedule} disabled={busy || !newDate || !newTime}>
            {busy ? 'Saving…' : 'Save Changes'}
          </button>
        </Modal.Footer>
      </Modal>
    </div>
  )
}
