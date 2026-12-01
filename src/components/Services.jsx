import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeading from './SectionHeading.jsx'
import ServiceCard from './ServiceCard.jsx'
import { categories, services } from '../data/services.js'

export default function Services({ limit, showHeading = true }) {
  const [active, setActive] = useState('hair')

  const display = limit
    ? services.slice(0, limit)
    : services.filter((s) => s.category === active)

  return (
    <section className="section" id="services">
      <div className="container">
        {showHeading && (
          <SectionHeading
            eyebrow="Our Services"
            title="Beauty &"
            accent="Grooming Menu"
            subtitle="Explore our curated menu of hair, beauty, spa and grooming services — all delivered by expert professionals."
          />
        )}

        {!limit && (
          <div className="category-tabs">
            {categories.map((c) => {
              const Icon = c.icon
              return (
                <button
                  key={c.id}
                  className={`filter-pill ${active === c.id ? 'active' : ''}`}
                  onClick={() => setActive(c.id)}
                >
                  <Icon className="me-1" /> {c.label}
                </button>
              )
            })}
          </div>
        )}

        <motion.div layout className="row g-4">
          <AnimatePresence mode="popLayout">
            {display.map((service, i) => (
              <div className="col-md-6 col-lg-3 col-sm-6" key={service.id}>
                <ServiceCard service={service} index={i} />
              </div>
            ))}
          </AnimatePresence>
        </motion.div>

        {limit && (
          <div className="text-center mt-4">
            <Link to="/services" className="btn btn-outline-gold">
              View All Services
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
