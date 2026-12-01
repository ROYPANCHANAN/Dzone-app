import { motion } from 'framer-motion'
import Carousel from 'react-bootstrap/Carousel'
import { FaStar, FaWhatsapp, FaPen } from 'react-icons/fa'
import SectionHeading from './SectionHeading.jsx'
import { reviews, averageRating, ratingCount } from '../data/reviews.js'
import { whatsappLink } from '../config.js'

function Stars({ rating }) {
  return (
    <span className="stars">
      {[1, 2, 3, 4, 5].map((n) => (
        <FaStar key={n} style={{ opacity: n <= rating ? 1 : 0.25 }} />
      ))}
    </span>
  )
}

export default function Reviews({ showHeading = true }) {
  return (
    <section className="section" id="reviews">
      <div className="container container-tight">
        {showHeading && (
          <SectionHeading
            eyebrow="Testimonials"
            title="Our Customer"
            accent="Reviews"
            subtitle="Lovely words from our valued guests. These are sample testimonials shown for demonstration."
          />
        )}

        <motion.div
          className="rating-banner"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="rating-big">{averageRating()}</span>
          <span>
            <Stars rating={5} />
            <span className="d-block mt-1" style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
              Based on {ratingCount()} sample review{ratingCount() === 1 ? '' : 's'}
            </span>
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
        >
          <Carousel indicators controls interval={5000} className="review-carousel">
            {reviews.map((r) => (
              <Carousel.Item key={r.id}>
                <div className="px-md-5">
                  <div className="review-card glass text-center">
                    <Stars rating={r.rating} />
                    <p className="comment">"{r.comment}"</p>
                    <div className="who justify-content-center">
                      <span className="review-avatar">{r.initials}</span>
                      <span className="text-start">
                        <span className="name d-block">{r.name}</span>
                        <span className="service">
                          {r.service} ·{' '}
                          {new Date(r.date).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </Carousel.Item>
            ))}
          </Carousel>
        </motion.div>

        <div className="text-center mt-4">
          <a
            href={whatsappLink('Hello Glamour World! I would like to share my review of your services.')}
            target="_blank"
            rel="noreferrer"
            className="btn btn-rose"
          >
            <FaPen className="me-2" /> Submit a Review
          </a>
        </div>

        <p className="text-center mt-3 mb-0" style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>
          <FaWhatsapp className="me-1" />
          Reviews above are clearly-labelled samples until genuine customer feedback is provided.
        </p>
      </div>
    </section>
  )
}
