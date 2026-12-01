import { FaUser, FaCalendarAlt, FaClock, FaCut, FaStickyNote, FaTag } from 'react-icons/fa'
import { formatPrice } from '../config'
import { formatDateLong } from '../services/bookingService'
import { computeAmounts } from '../services/paymentService'

export default function BookingSummary({ booking, showPaymentBreakdown = false }) {
  const price = booking?.servicePrice || booking?.price || 0
  const { advance, advancePercentage, full } = computeAmounts(price)
  const dateLabel = booking?.date ? formatDateLong(booking.date) : 'Not selected'

  const rows = [
    { icon: FaCut, k: 'Service', v: booking?.serviceTitle || 'Not selected' },
    { icon: FaTag, k: 'Category', v: booking?.categoryLabel || '—' },
    { icon: FaUser, k: 'Stylist', v: booking?.staffName || 'Any available stylist' },
    { icon: FaCalendarAlt, k: 'Date', v: dateLabel },
    { icon: FaClock, k: 'Time', v: booking?.time || 'Not selected' },
  ]

  if (booking?.requests) {
    rows.push({ icon: FaStickyNote, k: 'Requests', v: booking.requests })
  }

  return (
    <div>
      {rows.map((r) => {
        const Icon = r.icon
        return (
          <div className="row" key={r.k}>
            <span className="k">
              <Icon className="me-2" />
              {r.k}
            </span>
            <span className="text-end" style={{ maxWidth: '60%' }}>
              {r.v}
            </span>
          </div>
        )
      })}

      <div className="row">
        <span className="k">
          <FaClock className="me-2" /> Duration
        </span>
        <span>{booking?.duration || 30} min</span>
      </div>

      <div className="row pt-3">
        <span className="k">Total Price</span>
        <span className="total">{formatPrice(full)}</span>
      </div>

      {showPaymentBreakdown && (
        <div className="mt-3">
          <div className="row">
            <span className="k">Advance ({advancePercentage}%)</span>
            <span>{formatPrice(advance)}</span>
          </div>
          <div className="row">
            <span className="k">Balance at salon</span>
            <span>{formatPrice(full - advance)}</span>
          </div>
        </div>
      )}
    </div>
  )
}
