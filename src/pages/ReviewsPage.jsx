import Reviews from '../components/Reviews.jsx'
import Ranking from '../components/Ranking.jsx'

export default function ReviewsPage() {
  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <h1>
            Customer <span className="text-gold">Reviews</span>
          </h1>
          <p>Hear what our guests say about their Glamour World experience.</p>
        </div>
      </div>
      <Reviews showHeading={false} />
      <Ranking />
    </div>
  )
}
