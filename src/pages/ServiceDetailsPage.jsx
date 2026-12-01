import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaClock, FaArrowLeft, FaWhatsapp, FaCalendarCheck } from 'react-icons/fa'
import { getService, getCategory, getServicesByCategory } from '../data/services.js'
import { formatPrice, whatsappLink } from '../config.js'
import ServiceCard from '../components/ServiceCard.jsx'

export default function ServiceDetailsPage() {
  const { id } = useParams()
  const service = getService(id)

  if (!service) {
    return (
      <div className="page container text-center" style={{ paddingTop: '140px' }}>
        <h2>Service not found</h2>
        <Link to="/services" className="btn btn-gold mt-3">Back to Services</Link>
      </div>
    )
  }

  const category = getCategory(service.category)
  const Icon = service.icon
  const related = getServicesByCategory(service.category).filter((s) => s.id !== service.id).slice(0, 4)

  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <Link to="/services" className="btn btn-ghost btn-sm mb-4">
            <FaArrowLeft className="me-2" /> All Services
          </Link>
          <div className="d-flex align-items-center gap-4 flex-wrap">
            <div className="service-icon" style={{ margin: 0, width: 72, height: 72, fontSize: '1.8rem' }}>
              <Icon />
            </div>
            <div>
              <span className="eyebrow">{category?.label}</span>
              <h1>{service.title}</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="container container-tight">
        <div className="row g-4 align-items-start">
          <div className="col-lg-6">
            <motion.img
              src={service.image}
              alt={service.title}
              className="rounded-4 w-100"
              style={{ maxHeight: 420, objectFit: 'cover' }}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <div className="col-lg-6">
            <div className="glass p-4">
              <p style={{ color: 'var(--muted)', lineHeight: 1.8 }}>{service.description}</p>

              <div className="service-meta my-4">
                <span><FaClock className="me-1" /> {service.duration} minutes</span>
                <span className="price-tag">{formatPrice(service.price)} <small>onwards</small></span>
              </div>

              <div className="d-grid gap-2">
                <Link to={`/booking?service=${service.id}`} className="btn btn-gold">
                  <FaCalendarCheck className="me-2" /> Book This Service
                </Link>
                <a
                  href={whatsappLink(`Hello Glamour World! I'd like to book: ${service.title} (₹${service.price}).`)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-whatsapp"
                >
                  <FaWhatsapp className="me-2" /> Book via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-5">
            <h3 className="mb-4">More in {category?.label}</h3>
            <div className="row g-4">
              {related.map((s, i) => (
                <div className="col-md-6 col-lg-3" key={s.id}>
                  <ServiceCard service={s} index={i} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
