import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaClock, FaArrowRight } from 'react-icons/fa'
import { formatPrice } from '../config'

export default function ServiceCard({ service, index = 0 }) {
  const Icon = service.icon
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: (index % 4) * 0.08, duration: 0.5 }}
    >
      <div className="service-card">
        <Link to={`/services/${service.id}`} className="service-img">
          <img src={service.image} alt={service.title} loading="lazy" />
        </Link>
        <div className="service-body">
          <div className="service-icon">
            <Icon />
          </div>
          <Link to={`/services/${service.id}`} className="service-title d-block">
            {service.title}
          </Link>
          <p className="service-desc">{service.description}</p>
          <div className="service-meta">
            <span>
              <FaClock /> {service.duration} min
            </span>
            <span className="price-tag">
              {formatPrice(service.price)} <small>onwards</small>
            </span>
          </div>
          <div className="d-flex gap-2">
            <Link to={`/booking?service=${service.id}`} className="btn btn-rose btn-sm flex-fill">
              Book Now
            </Link>
            <Link to={`/services/${service.id}`} className="btn btn-ghost btn-sm">
              <FaArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
