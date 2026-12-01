import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import Form from 'react-bootstrap/Form'
import Alert from 'react-bootstrap/Alert'
import { FaSpinner, FaArrowRight, FaCut, FaUser, FaCalendarAlt, FaClock } from 'react-icons/fa'
import BookingSummary from './BookingSummary.jsx'
import { categories, services, staffMembers, getCategory, getService } from '../data/services.js'
import { getBookableDates, getAvailableSlots, formatDateKey, formatDateLong } from '../services/bookingService.js'
import { useBooking } from '../context/BookingContext.jsx'

export default function Booking() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { updateDraft, submitBooking } = useBooking()

  const preselectedService = searchParams.get('service')
  const presel = preselectedService ? getService(preselectedService) : null

  const [form, setForm] = useState({
    name: '',
    phone: '',
    whatsapp: '',
    email: '',
    categoryId: presel?.category || '',
    serviceId: presel?.id || '',
    staffId: 'any',
    date: '',
    time: '',
    requests: '',
  })
  const [slots, setSlots] = useState([])
  const [slotsLoading, setSlotsLoading] = useState(false)
  const [validated, setValidated] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const dates = useMemo(() => getBookableDates(14), [])
  const servicesForCategory = useMemo(
    () => (form.categoryId ? services.filter((s) => s.category === form.categoryId) : []),
    [form.categoryId]
  )
  const selectedService = getService(form.serviceId)
  const selectedCategory = getCategory(form.categoryId)
  const selectedStaff = staffMembers.find((s) => s.id === form.staffId)

  const update = (patch) => setForm((p) => ({ ...p, ...patch }))

  // Load available slots whenever the key inputs change.
  useEffect(() => {
    if (!form.date || !form.serviceId) {
      setSlots([])
      return
    }
    let cancelled = false
    setSlotsLoading(true)
    getAvailableSlots(form.date, form.serviceId, form.staffId)
      .then((s) => {
        if (!cancelled) {
          setSlots(s)
          if (form.time && !s.includes(form.time)) update({ time: '' })
        }
      })
      .catch(() => !cancelled && setSlots([]))
      .finally(() => !cancelled && setSlotsLoading(false))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.date, form.serviceId, form.staffId])

  const handleCategory = (id) => {
    update({ categoryId: id, serviceId: '', time: '' })
  }
  const handleService = (id) => {
    update({ serviceId: id, time: '' })
  }
  const handleDate = (d) => {
    update({ date: formatDateKey(d), time: '' })
  }

  const summary = {
    serviceTitle: selectedService?.title,
    servicePrice: selectedService?.price,
    duration: selectedService?.duration,
    categoryLabel: selectedCategory?.label,
    staffName: selectedStaff?.name,
    date: form.date,
    time: form.time,
    requests: form.requests,
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const formEl = e.currentTarget
    if (!formEl.checkValidity() || !form.serviceId || !form.date || !form.time) {
      setValidated(true)
      setError('Please complete all required fields and choose a date and time slot.')
      return
    }
    setValidated(false)
    setError('')
    setSubmitting(true)
    try {
      const booking = await submitBooking({
        name: form.name,
        phone: form.phone,
        whatsapp: form.whatsapp || form.phone,
        email: form.email,
        categoryId: form.categoryId,
        categoryLabel: selectedCategory?.label,
        serviceId: form.serviceId,
        staffId: form.staffId,
        staffName: selectedStaff?.name,
        date: form.date,
        time: form.time,
        requests: form.requests,
      })
      updateDraft({ ...form, staffName: selectedStaff?.name, categoryLabel: selectedCategory?.label })
      navigate('/payment', { state: { bookingId: booking.id } })
    } catch (err) {
      setError(err.message || 'Could not create booking. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="section pt-3">
      <div className="container">
        <div className="page-hero rounded-4 mb-4" style={{ padding: '48px 24px' }}>
          <h1>Book Your Appointment</h1>
          <p>Select your service, choose a date and time, and confirm your booking in just a few steps.</p>
        </div>

        <div className="booking-layout">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Form noValidate validated={validated} onSubmit={onSubmit} className="form-card glass">
              {error && <Alert variant="danger">{error}</Alert>}

              <h5 className="mb-3 d-flex align-items-center gap-2">
                <FaCut className="text-rose" /> Choose Service
              </h5>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <Form.Group>
                    <Form.Label>Service Category</Form.Label>
                    <Form.Select required value={form.categoryId} onChange={(e) => handleCategory(e.target.value)}>
                      <option value="">Select category</option>
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>{c.label}</option>
                      ))}
                    </Form.Select>
                    <Form.Control.Feedback type="invalid">Select a category.</Form.Control.Feedback>
                  </Form.Group>
                </div>
                <div className="col-md-6 mb-3">
                  <Form.Group>
                    <Form.Label>Service</Form.Label>
                    <Form.Select
                      required
                      value={form.serviceId}
                      onChange={(e) => handleService(e.target.value)}
                      disabled={!form.categoryId}
                    >
                      <option value="">Select service</option>
                      {servicesForCategory.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.title} — ₹{s.price}
                        </option>
                      ))}
                    </Form.Select>
                    <Form.Control.Feedback type="invalid">Select a service.</Form.Control.Feedback>
                  </Form.Group>
                </div>
              </div>

              <div className="mb-3">
                <Form.Group>
                  <Form.Label>Staff Member (optional)</Form.Label>
                  <Form.Select value={form.staffId} onChange={(e) => update({ staffId: e.target.value })}>
                    {staffMembers.map((s) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </div>

              <h5 className="mb-3 d-flex align-items-center gap-2 mt-4">
                <FaCalendarAlt className="text-rose" /> Choose Date &amp; Time
              </h5>
              <Form.Group className="mb-3">
                <Form.Label>Date</Form.Label>
                <div className="date-grid">
                  {dates.map((d) => {
                    const key = formatDateKey(d)
                    return (
                      <button
                        type="button"
                        key={key}
                        className={`date-btn ${form.date === key ? 'selected' : ''}`}
                        onClick={() => handleDate(d)}
                      >
                        <span className="d d-block">
                          {d.toLocaleDateString('en-IN', { weekday: 'short' })}
                        </span>
                        {d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                      </button>
                    )
                  })}
                </div>
                <Form.Text>Thursday is closed and is not shown.</Form.Text>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Available Time Slot</Form.Label>
                {slotsLoading ? (
                  <div className="text-muted py-3">
                    <FaSpinner className="spin me-2" /> Loading slots…
                  </div>
                ) : slots.length === 0 ? (
                  <div className="text-muted py-2">
                    {form.date && form.serviceId
                      ? 'No slots available for this day.'
                      : 'Select a service and date to see available slots.'}
                  </div>
                ) : (
                  <div className="slot-grid">
                    {slots.map((slot) => (
                      <button
                        type="button"
                        key={slot}
                        className={`slot-btn ${form.time === slot ? 'selected' : ''}`}
                        onClick={() => update({ time: slot })}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                )}
              </Form.Group>

              <h5 className="mb-3 d-flex align-items-center gap-2 mt-4">
                <FaUser className="text-rose" /> Your Details
              </h5>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <Form.Group>
                    <Form.Label>Name</Form.Label>
                    <Form.Control required name="name" value={form.name} onChange={(e) => update({ name: e.target.value })} placeholder="Your name" />
                    <Form.Control.Feedback type="invalid">Please enter your name.</Form.Control.Feedback>
                  </Form.Group>
                </div>
                <div className="col-md-6 mb-3">
                  <Form.Group>
                    <Form.Label>Phone Number</Form.Label>
                    <Form.Control required name="phone" value={form.phone} onChange={(e) => update({ phone: e.target.value })} placeholder="Phone number" pattern="[0-9+\- ]{7,}" />
                    <Form.Control.Feedback type="invalid">Enter a valid phone number.</Form.Control.Feedback>
                  </Form.Group>
                </div>
                <div className="col-md-6 mb-3">
                  <Form.Group>
                    <Form.Label>WhatsApp Number</Form.Label>
                    <Form.Control name="whatsapp" value={form.whatsapp} onChange={(e) => update({ whatsapp: e.target.value })} placeholder="Optional" />
                    <Form.Text>Defaults to your phone number.</Form.Text>
                  </Form.Group>
                </div>
                <div className="col-md-6 mb-3">
                  <Form.Group>
                    <Form.Label>Email</Form.Label>
                    <Form.Control type="email" name="email" value={form.email} onChange={(e) => update({ email: e.target.value })} placeholder="you@example.com" />
                    <Form.Control.Feedback type="invalid">Enter a valid email.</Form.Control.Feedback>
                  </Form.Group>
                </div>
              </div>

              <Form.Group className="mb-3">
                <Form.Label>Special Requests</Form.Label>
                <Form.Control as="textarea" rows={3} value={form.requests} onChange={(e) => update({ requests: e.target.value })} placeholder="Any preferences or requests (optional)" />
              </Form.Group>

              <button type="submit" className="btn btn-gold w-100" disabled={submitting}>
                {submitting ? (
                  <>
                    <FaSpinner className="spin me-2" /> Creating Booking…
                  </>
                ) : (
                  <>
                    Continue to Payment <FaArrowRight className="ms-2" />
                  </>
                )}
              </button>
            </Form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="summary-card glass">
              <h5 className="mb-3 d-flex align-items-center gap-2">
                <FaClock className="text-gold" /> Booking Summary
              </h5>
              <BookingSummary booking={summary} showPaymentBreakdown />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
