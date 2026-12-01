import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  FaStar,
  FaBullseye,
  FaEye,
  FaHeart,
  FaCut,
  FaSmile,
  FaSpa,
} from 'react-icons/fa'
import SectionHeading from './SectionHeading.jsx'

const IMAGES = [
  'https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&w=900&q=80', // interior
  'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80', // styling
  'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80', // beauty
  'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=80', // spa
]

const POINTS = [
  { icon: FaHeart, title: 'Beauty & Wellness', text: 'Treatments that nurture both your look and your wellbeing.' },
  { icon: FaCut, title: 'Professional Grooming', text: 'Expert stylists and therapists for every need.' },
  { icon: FaSmile, title: 'Customer Satisfaction', text: 'Personalised service and a warm welcome, always.' },
  { icon: FaSpa, title: 'Relaxation & Self-care', text: 'A calm escape designed to help you unwind.' },
]

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHeading
          eyebrow="About Our Salon"
          title="Welcome to"
          accent="Glamour World"
          subtitle="Glamour World is a unisex salon and beauty spa dedicated to enhancing your style, confidence, and relaxation. We offer beauty, grooming, hair styling, and spa services in a comfortable and welcoming environment."
        />

        <div className="about-grid mt-4">
          <motion.div
            className="about-images"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <div className="about-img-card tall">
              <img src={IMAGES[0]} alt="Luxury salon interior" loading="lazy" />
            </div>
            <div className="about-img-card">
              <img src={IMAGES[1]} alt="Hair styling" loading="lazy" />
            </div>
            <div className="about-img-card">
              <img src={IMAGES[2]} alt="Beauty treatment" loading="lazy" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-3">
              <h5 className="mb-2 d-flex align-items-center gap-2">
                <FaBullseye className="text-rose" /> Our Mission
              </h5>
              <p className="text-muted mb-3" style={{ color: 'var(--muted)' }}>
                To provide personalised, premium beauty and grooming experiences that make every
                customer look and feel their absolute best.
              </p>
              <h5 className="mb-2 d-flex align-items-center gap-2">
                <FaEye className="text-gold" /> Our Vision
              </h5>
              <p className="mb-3" style={{ color: 'var(--muted)' }}>
                To be the most loved unisex salon and beauty spa — a place where luxury,
                relaxation and confidence come together.
              </p>
            </div>

            <ul className="about-points">
              {POINTS.map((p, i) => {
                const Icon = p.icon
                return (
                  <motion.li
                    key={p.title}
                    className="about-point"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                  >
                    <span className="icon">
                      <Icon />
                    </span>
                    <span>
                      <h6>{p.title}</h6>
                      <p>{p.text}</p>
                    </span>
                  </motion.li>
                )
              })}
            </ul>

            <div className="mt-4 d-flex align-items-center gap-3 flex-wrap">
              <Link to="/booking" className="btn btn-rose">
                <FaStar className="me-2" /> Book an Appointment
              </Link>
              <Link to="/gallery" className="btn btn-outline-gold">
                View Gallery
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
