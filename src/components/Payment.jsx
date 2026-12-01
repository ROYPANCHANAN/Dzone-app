import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Alert from 'react-bootstrap/Alert'
import { FaSpinner, FaLock, FaMoneyBillWave, FaShieldAlt } from 'react-icons/fa'
import BookingSummary from './BookingSummary.jsx'
import { getBooking } from '../services/bookingService.js'
import { computeAmounts, getPaymentModes, payWithRazorpay } from '../services/paymentService.js'
import { useBooking } from '../context/BookingContext.jsx'
import { formatPrice } from '../config.js'

export default function Payment() {
  const navigate = useNavigate()
  const location = useLocation()
  const { lastBooking, confirm } = useBooking()

  const booking = lastBooking || getBooking(location.state?.bookingId)
  const [mode, setMode] = useState('advance')
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState('')

  if (!booking) {
    return (
      <div className="page container text-center" style={{ paddingTop: '120px' }}>
        <h2>No booking found</h2>
        <p className="text-muted">Please create a booking first.</p>
        <button className="btn btn-gold" onClick={() => navigate('/booking')}>
          Go to Booking
        </button>
      </div>
    )
  }

  const { full, advance, advancePercentage } = computeAmounts(booking.servicePrice)
  const amount = mode === 'full' ? full : advance
  const modes = getPaymentModes()

  const handlePay = async () => {
    setError('')
    setProcessing(true)
    try {
      if (mode === 'cash') {
        await confirm(booking.id, { mode: 'cash', amount: 0 })
        navigate(`/booking/confirmation/${booking.id}`)
        return
      }
      const result = await payWithRazorpay({
        amount,
        name: booking.name,
        email: booking.email,
        phone: booking.phone,
        bookingId: booking.bookingId,
      })
      if (result.success) {
        await confirm(booking.id, { mode, amount })
        navigate('/payment/success', { state: { bookingId: booking.id } })
      } else {
        navigate('/payment/failure', { state: { bookingId: booking.id } })
      }
    } catch (err) {
      setError(err.message || 'Payment failed. Please try again.')
    } finally {
      setProcessing(false)
    }
  }

  return (
    <section className="section pt-3">
      <div className="container container-tight">
        <div className="page-hero rounded-4 mb-4" style={{ padding: '48px 24px' }}>
          <h1>Secure Payment</h1>
          <p>Complete your booking with a secure payment, or pay in cash at the salon.</p>
        </div>

        <div className="booking-layout">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="form-card glass">
              {error && <Alert variant="danger">{error}</Alert>}

              <h5 className="mb-3 d-flex align-items-center gap-2">
                <FaMoneyBillWave className="text-gold" /> Choose Payment Option
              </h5>

              <div className="d-grid gap-2 mb-4">
                {modes.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`slot-btn text-start px-3 py-3 ${mode === m.id ? 'selected' : ''}`}
                    style={{ borderRadius: 12, textAlign: 'left' }}
                    onClick={() => setMode(m.id)}
                  >
                    <span className="d-block fw-semibold">{m.label}</span>
                    {m.id !== 'cash' && (
                      <span className="d-block mt-1" style={{ fontSize: '0.8rem', opacity: 0.85 }}>
                        {m.id === 'advance'
                          ? `Pay ${formatPrice(advance)} now · balance ${formatPrice(full - advance)} at salon`
                          : `Pay ${formatPrice(full)} now`}
                      </span>
                    )}
                  </button>
                ))}
              </div>

              <div className="d-flex align-items-center gap-2 mb-3" style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>
                <FaLock className="text-gold" />
                <span>Payments are secured via Razorpay — UPI, cards and net banking supported.</span>
              </div>

              <button className="btn btn-gold w-100" onClick={handlePay} disabled={processing}>
                {processing ? (
                  <>
                    <FaSpinner className="spin me-2" /> Processing…
                  </>
                ) : mode === 'cash' ? (
                  'Confirm Booking (Pay at Salon)'
                ) : (
                  <>
                    <FaShieldAlt className="me-2" /> Pay {formatPrice(amount)} Securely
                  </>
                )}
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="summary-card glass">
              <h5 className="mb-3">Booking Summary</h5>
              <BookingSummary booking={booking} showPaymentBreakdown />
              <div className="mt-3 p-3 rounded-3" style={{ background: 'rgba(212,175,117,0.08)', fontSize: '0.85rem', color: 'var(--muted)' }}>
                <FaShieldAlt className="text-gold me-1" />
                Your booking is only confirmed after payment is verified.
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
