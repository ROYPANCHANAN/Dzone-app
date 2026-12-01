import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { FaTimes, FaExpand } from 'react-icons/fa'
import SectionHeading from './SectionHeading.jsx'
import { gallery, galleryCategories, getGalleryByCategory } from '../data/gallery.js'

export default function Gallery({ limit, showHeading = true }) {
  const [active, setActive] = useState('all')
  const [selected, setSelected] = useState(null)

  const items = getGalleryByCategory(active)
  const display = limit ? items.slice(0, limit) : items

  return (
    <section className="section" id="gallery">
      <div className="container">
        {showHeading && (
          <SectionHeading
            eyebrow="Our Work"
            title="Beauty & Spa"
            accent="Gallery"
            subtitle="A glimpse into our world of transformations, treatments and luxurious moments."
          />
        )}

        <div className="category-tabs">
          {galleryCategories.map((c) => (
            <button
              key={c.id}
              className={`filter-pill ${active === c.id ? 'active' : ''}`}
              onClick={() => setActive(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>

        <motion.div layout className="gallery-grid">
          <AnimatePresence mode="popLayout">
            {display.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35 }}
                className="gallery-item"
                onClick={() => setSelected(item)}
              >
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="caption">
                  <FaExpand className="me-2" />
                  {item.title}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {limit && (
          <div className="text-center mt-4">
            <Link to="/gallery" className="btn btn-outline-gold">
              View Full Gallery
            </Link>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <button className="close" onClick={() => setSelected(null)} aria-label="Close">
              <FaTimes />
            </button>
            <motion.img
              src={selected.image}
              alt={selected.title}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              onClick={(e) => e.stopPropagation()}
            />
            <div className="caption-lg">{selected.title}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
