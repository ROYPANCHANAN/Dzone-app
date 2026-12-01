import About from '../components/About.jsx'
import OpeningHours from '../components/OpeningHours.jsx'

export default function AboutPage() {
  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <h1>
            About <span className="text-gold">Glamour World</span>
          </h1>
          <p>
            A unisex salon and beauty spa dedicated to enhancing your style, confidence and
            relaxation.
          </p>
        </div>
      </div>
      <About />
      <OpeningHours />
    </div>
  )
}
