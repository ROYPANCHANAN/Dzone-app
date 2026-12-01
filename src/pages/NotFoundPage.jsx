import { Link } from 'react-router-dom'
import { FaHome, FaExclamationCircle } from 'react-icons/fa'

export default function NotFoundPage() {
  return (
    <div className="page container text-center" style={{ paddingTop: '160px', minHeight: '70vh' }}>
      <FaExclamationCircle className="text-rose" size={56} />
      <h1 className="mt-4">Page Not Found</h1>
      <p className="text-muted">The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn btn-gold mt-3">
        <FaHome className="me-2" /> Back to Home
      </Link>
    </div>
  )
}
