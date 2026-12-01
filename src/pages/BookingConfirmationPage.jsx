import { useParams, Link } from 'react-router-dom'
import { FaCheckCircle, FaWhatsapp, FaHome, FaCalendarAlt } from 'react-icons/fa'
import BookingSummary from '../components/BookingSummary.jsx'
import { getBooking } from '../services/bookingService.js'
import { whatsappLink } from '../config.js'

export default function BookingConfirmationPage() {
  const { id } = useParams()
  const booking = getBooking(id)

  if (!booking) {
    return (
      <div className="page container text-center" style={{ paddingTop: '140px' }}>
        <h2>Booking not found</h2>
        <Link to="/booking" className="btn btn-gold mt-3">Make a Booking</Link>
      </div>
    )
  }

  const waMessage = `Hello Glamour World! I've booked an appointment.%0ABooking ID: ${booking.bookingId}%0AService: ${booking.serviceTitle}%0ADate: ${booking.date} at ${booking.time}.`

  return (
    <div className="page">
      <div className="status-hero">
        <div className="icon-wrap success">
          <FaCheckCircle />
        </div>
        <h1>Appointment Booked!</h1>
        <p className="text-muted mx-auto" style={{ maxWidth: 560 }}>
          {booking.status === 'confirmed'
            ? 'Your appointment is confirmed. We look forward to welcoming you!'
            : 'Your appointment request has been received. Complete payment to confirm your slot.'}
        </p>
      </div>

      <div className="container container-tight">
        <div className="summary-card glass">
          <div className="text-center mb-4">
            <div className="eyebrow justify-content-center">Booking ID</div>
            <h2 className="mb-0 text-gold">{booking.bookingId}</h2>
            <span
              className="booking-badge d-inline-block mt-2"
              style={{ display: 'inline-block' }}
            >
              {booking.status}
            </span>
          </div>

          <BookingSummary booking={booking} showPaymentBreakdown />

          <div className="d-grid gap-2 mt-4">
            <a
              href={whatsappLink(waMessage.replace(/%0A/g, '\n'))}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp"
            >
              <FaWhatsapp className="me-2" /> Send Booking on WhatsApp
            </a>
            <Link to="/my-bookings" className="btn btn-outline-gold">
              <FaCalendarAlt className="me-2" /> Manage My Bookings
            </Link>
            <Link to="/" className="btn btn-ghost">
              <FaHome className="me-2" /> Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
