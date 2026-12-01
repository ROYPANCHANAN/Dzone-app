import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Form from 'react-bootstrap/Form'
import Alert from 'react-bootstrap/Alert'
import { FaUser, FaSave, FaCalendarAlt, FaPlus, FaPhoneAlt, FaEnvelope } from 'react-icons/fa'

const PROFILE_KEY = 'glamourworld_profile'

function loadProfile() {
  try {
    return JSON.parse(localStorage.getItem(PROFILE_KEY)) || {}
  } catch {
    return {}
  }
}

export default function ProfilePage() {
  const [profile, setProfile] = useState(loadProfile())
  const [saved, setSaved] = useState(false)

  const update = (e) => setProfile((p) => ({ ...p, [e.target.name]: e.target.value }))

  const save = (e) => {
    e.preventDefault()
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile))
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const initials = (profile.name || 'Guest')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <h1>
            My <span className="text-gold">Profile</span>
          </h1>
          <p>Manage your details and appointments.</p>
        </div>
      </div>

      <div className="container container-tight">
        <motion.div
          className="profile-head glass"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="profile-avatar">{initials}</span>
          <div>
            <h4 className="mb-1">{profile.name || 'Guest Customer'}</h4>
            <div style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
              {profile.phone && (
                <span className="me-3">
                  <FaPhoneAlt className="me-1" /> {profile.phone}
                </span>
              )}
              {profile.email && (
                <span>
                  <FaEnvelope className="me-1" /> {profile.email}
                </span>
              )}
            </div>
          </div>
        </motion.div>

        <div className="row g-4">
          <div className="col-lg-7">
            <div className="form-card glass">
              <h5 className="mb-3 d-flex align-items-center gap-2">
                <FaUser className="text-rose" /> Personal Details
              </h5>
              {saved && <Alert variant="success">Profile saved successfully.</Alert>}
              <Form onSubmit={save}>
                <Form.Group className="mb-3">
                  <Form.Label>Name</Form.Label>
                  <Form.Control name="name" value={profile.name || ''} onChange={update} placeholder="Your name" />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Phone</Form.Label>
                  <Form.Control name="phone" value={profile.phone || ''} onChange={update} placeholder="Phone number" />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" name="email" value={profile.email || ''} onChange={update} placeholder="you@example.com" />
                </Form.Group>
                <button type="submit" className="btn btn-gold">
                  <FaSave className="me-2" /> Save Profile
                </button>
              </Form>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="summary-card glass">
              <h5 className="mb-3">Quick Links</h5>
              <div className="d-grid gap-2">
                <Link to="/my-bookings" className="btn btn-outline-gold">
                  <FaCalendarAlt className="me-2" /> My Bookings
                </Link>
                <Link to="/booking" className="btn btn-gold">
                  <FaPlus className="me-2" /> New Appointment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
