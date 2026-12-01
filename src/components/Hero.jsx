import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaWhatsapp, FaCalendarCheck, FaStar, FaClock, FaGem } from 'react-icons/fa'
import config, { whatsappLink } from '../config'

const HERO_IMG =
  'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1800&q=80'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: 'easeOut' },
  }),
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" style={{ backgroundImage: `url(${HERO_IMG})` }} />
      <div className="hero-overlay" />

      <div className="container position-relative">
        <div className="hero-content">
          <motion.span
            className="hero-eyebrow"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
          >
            <FaGem /> Luxury Beauty &amp; Spa
          </motion.span>

          <motion.h1 className="hero-title" variants={fadeUp} initial="hidden" animate="show" custom={1}>
            {config.salon.name.split(' ')[0]}{' '}
            <span className="accent">{config.salon.name.split(' ').slice(1).join(' ')}</span>
          </motion.h1>

          <motion.p className="hero-sub" variants={fadeUp} initial="hidden" animate="show" custom={2}>
            {config.salon.subtitle}
          </motion.p>

          <motion.p className="hero-desc" variants={fadeUp} initial="hidden" animate="show" custom={3}>
            {config.salon.description}
          </motion.p>

          <motion.div className="hero-cta" variants={fadeUp} initial="hidden" animate="show" custom={4}>
            <Link to="/booking" className="btn btn-gold">
              <FaCalendarCheck className="me-2" /> Book Your Appointment
            </Link>
            <Link to="/services" className="btn btn-outline-gold">
              Explore Services
            </Link>
            <a
              href={whatsappLink('Hello Glamour World! I would like to book an appointment.')}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp"
            >
              <FaWhatsapp className="me-2" /> Chat on WhatsApp
            </a>
          </motion.div>
        </div>
      </div>

      <div className="hero-float-cards">
        <motion.div
          className="float-card glass"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <span className="icon">
            <FaStar />
          </span>
          <span>
            <span className="label d-block">Experience</span>
            <span className="value">Premium &amp; Personalised</span>
          </span>
        </motion.div>
        <motion.div
          className="float-card glass"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.85, duration: 0.6 }}
        >
          <span className="icon">
            <FaClock />
          </span>
          <span>
            <span className="label d-block">Opening</span>
            <span className="value">Sun–Wed, Fri–Sat</span>
          </span>
        </motion.div>
      </div>
    </section>
  )
}
