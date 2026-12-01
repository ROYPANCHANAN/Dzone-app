import { useParams, Link } from 'react-router-dom'
import { FaArrowLeft, FaCalendarAlt, FaUser } from 'react-icons/fa'
import { getBlog, getBlogCategory, blogs } from '../data/blogs.js'

export default function BlogDetailsPage() {
  const { id } = useParams()
  const post = getBlog(id)

  if (!post) {
    return (
      <div className="page container text-center" style={{ paddingTop: '140px' }}>
        <h2>Article not found</h2>
        <Link to="/blog" className="btn btn-gold mt-3">Back to Journal</Link>
      </div>
    )
  }

  const category = getBlogCategory(post.category)
  const related = blogs.filter((b) => b.id !== post.id && b.category === post.category).slice(0, 3)

  return (
    <div className="page">
      <div className="page-hero">
        <div className="container container-tight">
          <Link to="/blog" className="btn btn-ghost btn-sm mb-4">
            <FaArrowLeft className="me-2" /> All Articles
          </Link>
          <span className="blog-category">{category?.label || post.category}</span>
          <h1 className="mt-3">{post.title}</h1>
          <div className="d-flex gap-3 flex-wrap" style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>
            <span><FaUser className="me-1" /> {post.author}</span>
            <span>
              <FaCalendarAlt className="me-1" />{' '}
              {new Date(post.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
          </div>
        </div>
      </div>

      <div className="container container-tight">
        <div className="blog-detail-hero">
          <img src={post.image} alt={post.title} />
        </div>
        <div className="blog-detail-content">
          {post.content.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        {related.length > 0 && (
          <div className="mt-5">
            <h3 className="mb-4">Related Articles</h3>
            <div className="row g-4">
              {related.map((r) => (
                <div className="col-md-4" key={r.id}>
                  <Link to={`/blog/${r.id}`} className="blog-card">
                    <img src={r.image} alt={r.title} loading="lazy" />
                    <div className="body">
                      <span className="blog-category">{getBlogCategory(r.category)?.label || r.category}</span>
                      <h4>{r.title}</h4>
                      <p>{r.excerpt}</p>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
