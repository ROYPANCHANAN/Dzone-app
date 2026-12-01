import Services from '../components/Services.jsx'

export default function ServicesPage() {
  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <h1>
            Our <span className="text-gold">Services</span>
          </h1>
          <p>
            Explore our full menu of hair, beauty, spa and grooming services — each delivered with
            premium products and expert care.
          </p>
        </div>
      </div>
      <Services showHeading={false} />
    </div>
  )
}
