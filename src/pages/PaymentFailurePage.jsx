import { useLocation, Link } from 'react-router-dom'
import { FaTimesCircle, FaRedo, FaHome } from 'react-icons/fa'

export default function PaymentFailurePage() {
  const location = useLocation()
  const bookingId = location.state?.bookingId

  return (
    <div className="page">
      <div className="status-hero">
        <div className="icon-wrap failure">
          <FaTimesCircle />
        </div>
        <h1>Payment Failed</h1>
        <p className="text-muted mx-auto" style={{ maxWidth: 560 }}>
          We couldn't complete your payment. Your booking is still saved — you can try again or pay
          in cash at the salon.
        </p>
      </div>

      <div className="container container-tight">
        <div className="summary-card glass text-center">
          <div className="d-grid gap-2">
            <Link
              to="/payment"
              state={bookingId ? { bookingId } : undefined}
              className="btn btn-gold"
            >
              <FaRedo className="me-2" /> Try Again
            </Link>
            <Link to="/booking" className="btn btn-outline-gold">Start a New Booking</Link>
            <Link to="/" className="btn btn-ghost">
              <FaHome className="me-2" /> Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
