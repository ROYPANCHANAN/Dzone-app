import { motion } from 'framer-motion'
import { FaSmile, FaAward, FaGem, FaShieldAlt, FaCrown } from 'react-icons/fa'
import SectionHeading from './SectionHeading.jsx'

// Recognised strengths of the salon — general highlights, not invented
// awards or verified ratings.
const HIGHLIGHTS = [
  { icon: FaSmile, title: 'Customer Satisfaction', text: 'Personalised service and a warm, welcoming experience.' },
  { icon: FaAward, title: 'Quality Service', text: 'Skilled professionals and premium products for every treatment.' },
  { icon: FaGem, title: 'Professional Beauty Care', text: 'Expert care for hair, skin and nails you can trust.' },
  { icon: FaShieldAlt, title: 'Hygiene & Cleanliness', text: 'Sanitised tools and a spotless environment, always.' },
  { icon: FaCrown, title: 'Salon Experience', text: 'A luxurious, relaxing atmosphere designed around you.' },
]

export default function Ranking() {
  return (
    <section className="section" id="ranking">
      <div className="container">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="The Glamour World"
          accent="Experience"
          subtitle="What our guests value most about their time with us."
        />
        <div className="row g-4">
          {HIGHLIGHTS.map((h, i) => {
            const Icon = h.icon
            return (
              <div className="col-6 col-md-4 col-lg" key={h.title}>
                <motion.div
                  className="ranking-card glass"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                >
                  <span className="icon">
                    <Icon />
                  </span>
                  <h6>{h.title}</h6>
                  <p>{h.text}</p>
                </motion.div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
