import Contact from '../components/Contact.jsx'

export default function ContactPage() {
  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <h1>
            Contact <span className="text-gold">Us</span>
          </h1>
          <p>Have a question or ready to book? We'd love to hear from you.</p>
        </div>
      </div>
      <Contact />
    </div>
  )
}
