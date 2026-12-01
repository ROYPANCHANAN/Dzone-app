import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, accent, subtitle, center = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55 }}
      className={center ? 'text-center mb-4' : 'mb-4'}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="section-title">
        {title} {accent && <span className="accent">{accent}</span>}
      </h2>
      {subtitle && <p className={`section-sub ${center ? 'mx-auto' : ''}`}>{subtitle}</p>}
    </motion.div>
  )
}
