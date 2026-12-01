import { useState } from 'react'
import { motion } from 'framer-motion'
import Form from 'react-bootstrap/Form'
import Button from 'react-bootstrap/Button'
import Alert from 'react-bootstrap/Alert'
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelope,
  FaClock,
  FaPaperPlane,
  FaDirections,
} from 'react-icons/fa'
import SectionHeading from './SectionHeading.jsx'
import config, { telLink, whatsappLink, mapsLink, openingHoursText } from '../config'
import { apiSendEnquiry } from '../services/api.js'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', subject: '', message: '' })
  const [validated, setValidated] = useState(false)
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const update = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    const formEl = e.currentTarget
    if (!formEl.checkValidity()) {
      setValidated(true)
      return
    }
    setValidated(false)
    setSending(true)
    setError('')
    try {
      await apiSendEnquiry(form)
      setSent(true)
      setForm({ name: '', phone: '', email: '', subject: '', message: '' })
    } catch {
      setError('Could not send your enquiry. Please try again or reach us on WhatsApp.')
    } finally {
      setSending(false)
    }
  }

  const infoItems = [
    { icon: FaMapMarkerAlt, label: 'Salon Address', value: config.contact.address },
    { icon: FaPhoneAlt, label: 'Phone', value: config.contact.phone, href: telLink() },
    { icon: FaWhatsapp, label: 'WhatsApp', value: config.contact.phone, href: whatsappLink('Hello Glamour World! I have an enquiry.') },
    { icon: FaEnvelope, label: 'Email', value: config.contact.email, href: `mailto:${config.contact.email}` },
    { icon: FaClock, label: 'Opening Hours', value: `Sun–Wed, Fri–Sat · ${openingHoursText()}` },
  ]

  return (
    <section className="section" id="contact">
      <div className="container">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Contact"
          accent="Us"
          subtitle="Have a question or ready to book? We'd love to hear from you."
        />

        <div className="contact-layout">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
          >
            {infoItems.map((item) => {
              const Icon = item.icon
              const inner = (
                <>
                  <span className="icon">
                    <Icon />
                  </span>
                  <span>
                    <span className="label d-block">{item.label}</span>
                    <span className="value">{item.value}</span>
                  </span>
                </>
              )
              return item.href ? (
                <a key={item.label} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="contact-info-item">
                  {inner}
                </a>
              ) : (
                <div key={item.label} className="contact-info-item">
                  {inner}
                </div>
              )
            })}

            <div className="d-flex gap-2 mt-3 flex-wrap">
              <a href={telLink()} className="btn btn-rose">
                <FaPhoneAlt className="me-2" /> Call Now
              </a>
              <a href={whatsappLink('Hello Glamour World! I have an enquiry.')} target="_blank" rel="noreferrer" className="btn btn-whatsapp">
                <FaWhatsapp className="me-2" /> WhatsApp Now
              </a>
              <a href={mapsLink()} target="_blank" rel="noreferrer" className="btn btn-outline-gold">
                <FaDirections className="me-2" /> Directions
              </a>
            </div>

            {config.contact.mapsEmbedUrl ? (
              <iframe
                title="Salon location"
                src={config.contact.mapsEmbedUrl}
                className="map-frame mt-4"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <a href={mapsLink()} target="_blank" rel="noreferrer" className="d-block mt-4">
                <div className="map-frame glass d-flex align-items-center justify-content-center">
                  <span className="btn btn-outline-gold">
                    <FaMapMarkerAlt className="me-2" /> Open in Google Maps
                  </span>
                </div>
              </a>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
          >
            <div className="form-card glass">
              {sent ? (
                <Alert variant="success" className="mb-0">
                  <strong>Thank you!</strong> Your enquiry has been sent. We'll get back to you soon.
                </Alert>
              ) : (
                <Form noValidate validated={validated} onSubmit={submit}>
                  {error && <Alert variant="danger">{error}</Alert>}
                  <Form.Group className="mb-3" controlId="contactName">
                    <Form.Label>Name</Form.Label>
                    <Form.Control required name="name" value={form.name} onChange={update} placeholder="Your name" />
                    <Form.Control.Feedback type="invalid">Please enter your name.</Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="contactPhone">
                    <Form.Label>Phone</Form.Label>
                    <Form.Control required name="phone" value={form.phone} onChange={update} placeholder="Phone number" />
                    <Form.Control.Feedback type="invalid">Please enter your phone number.</Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="contactEmail">
                    <Form.Label>Email</Form.Label>
                    <Form.Control required type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" />
                    <Form.Control.Feedback type="invalid">Please enter a valid email.</Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="contactSubject">
                    <Form.Label>Subject</Form.Label>
                    <Form.Control required name="subject" value={form.subject} onChange={update} placeholder="How can we help?" />
                    <Form.Control.Feedback type="invalid">Please enter a subject.</Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="contactMessage">
                    <Form.Label>Message</Form.Label>
                    <Form.Control required as="textarea" rows={4} name="message" value={form.message} onChange={update} placeholder="Your message" />
                    <Form.Control.Feedback type="invalid">Please enter a message.</Form.Control.Feedback>
                  </Form.Group>

                  <Button type="submit" disabled={sending} className="btn btn-gold w-100">
                    {sending ? 'Sending…' : (
                      <>
                        <FaPaperPlane className="me-2" /> Send Enquiry
                      </>
                    )}
                  </Button>
                </Form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
