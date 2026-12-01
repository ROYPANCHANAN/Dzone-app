import { useLocation, Link } from 'react-router-dom'
import { FaCheckCircle, FaHome, FaReceipt } from 'react-icons/fa'
import BookingSummary from '../components/BookingSummary.jsx'
import { getBooking } from '../services/bookingService.js'

export default function PaymentSuccessPage() {
  const location = useLocation()
  const booking = getBooking(location.state?.bookingId) || location.state?.booking

  return (
    <div className="page">
      <div className="status-hero">
        <div className="icon-wrap success">
          <FaCheckCircle />
        </div>
        <h1>Payment Successful!</h1>
        <p className="text-muted mx-auto" style={{ maxWidth: 560 }}>
          Thank you for your payment. Your appointment is now confirmed.
        </p>
      </div>

      <div className="container container-tight">
        <div className="summary-card glass">
          <h5 className="mb-3 d-flex align-items-center gap-2">
            <FaReceipt className="text-gold" /> Receipt
          </h5>
          {booking ? (
            <>
              <div className="text-center mb-3">
                <span className="eyebrow justify-content-center">Booking ID</span>
                <h2 className="mb-0 text-gold">{booking.bookingId}</h2>
              </div>
              <BookingSummary booking={booking} showPaymentBreakdown />
            </>
          ) : (
            <p className="text-muted">Your payment was successful.</p>
          )}

          <div className="d-grid gap-2 mt-4">
            <Link to="/my-bookings" className="btn btn-gold">View My Bookings</Link>
            <Link to="/" className="btn btn-ghost">
              <FaHome className="me-2" /> Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
