import Blog from '../components/Blog.jsx'

export default function BlogPage() {
  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <h1>
            Beauty <span className="text-gold">Journal</span>
          </h1>
          <p>Tips, trends and expert advice for your hair, skin and overall wellness.</p>
        </div>
      </div>
      <Blog showHeading={false} />
    </div>
  )
}
