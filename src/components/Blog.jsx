import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaCalendarAlt, FaArrowRight } from 'react-icons/fa'
import SectionHeading from './SectionHeading.jsx'
import { blogs, getBlogCategory } from '../data/blogs.js'

export default function Blog({ limit, showHeading = true }) {
  const display = limit ? blogs.slice(0, limit) : blogs

  return (
    <section className="section" id="blog">
      <div className="container">
        {showHeading && (
          <SectionHeading
            eyebrow="Beauty Journal"
            title="Latest"
            accent="Insights"
            subtitle="Tips, trends and expert advice for your hair, skin and overall wellness."
          />
        )}

        <div className="row g-4">
          {display.map((post, i) => {
            const cat = getBlogCategory(post.category)
            return (
              <div className="col-md-6 col-lg-3" key={post.id}>
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: (i % 4) * 0.08, duration: 0.5 }}
                  style={{ height: '100%' }}
                >
                  <Link to={`/blog/${post.id}`} className="blog-card">
                    <img src={post.image} alt={post.title} loading="lazy" />
                    <div className="body">
                      <span className="blog-category">{cat?.label || post.category}</span>
                      <h4>{post.title}</h4>
                      <div className="date">
                        <FaCalendarAlt className="me-1" />{' '}
                        {new Date(post.date).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </div>
                      <p>{post.excerpt}</p>
                      <span className="btn btn-ghost btn-sm align-self-start">
                        Read More <FaArrowRight className="ms-1" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              </div>
            )
          })}
        </div>

        {limit && (
          <div className="text-center mt-4">
            <Link to="/blog" className="btn btn-outline-gold">
              Read All Articles
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
