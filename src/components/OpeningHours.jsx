import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaClock, FaCalendarCheck } from 'react-icons/fa'
import SectionHeading from './SectionHeading.jsx'
import config, { todayLabel, openingHoursText } from '../config'

export default function OpeningHours() {
  const days = [0, 1, 2, 3, 4, 5, 6]
  const today = new Date().getDay()

  return (
    <section className="section" id="hours">
      <div className="container container-tight">
        <SectionHeading
          eyebrow="Opening Hours"
          title="Plan Your"
          accent="Visit"
          subtitle="We're open Sunday to Wednesday and Friday to Saturday. Thursday is our rest day."
        />

        <motion.div
          className="hours-card glass"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
        >
          {days.map((d) => {
            const isClosed = config.hours.closedDays.includes(d)
            const isToday = d === today
            return (
              <div
                key={d}
                className={`hours-row ${isToday ? 'today' : ''} ${isClosed ? 'closed' : ''}`}
              >
                <span className="d-flex align-items-center gap-2">
                  <FaClock className="text-rose" />
                  {config.hours.labels[d]}
                  {isToday && (
                    <span className="badge rounded-pill" style={{ background: 'rgba(212,175,117,0.2)', color: 'var(--gold)' }}>
                      Today
                    </span>
                  )}
                </span>
                {isClosed ? (
                  <span className="status-badge closed">Closed</span>
                ) : (
                  <span className="status-badge open">{openingHoursText()}</span>
                )}
              </div>
            )
          })}

          <div className="text-center mt-4">
            <Link to="/booking" className="btn btn-gold">
              <FaCalendarCheck className="me-2" /> Book Appointment
            </Link>
          </div>
        </motion.div>

        <p className="text-center mt-3 mb-0" style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>
          Today is <strong className="text-gold">{todayLabel()}</strong>.
        </p>
      </div>
    </section>
  )
}
