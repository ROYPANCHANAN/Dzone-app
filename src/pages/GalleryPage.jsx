import Gallery from '../components/Gallery.jsx'

export default function GalleryPage() {
  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <h1>
            Beauty &amp; Spa <span className="text-gold">Gallery</span>
          </h1>
          <p>A glimpse into our world of transformations, treatments and luxurious moments.</p>
        </div>
      </div>
      <Gallery showHeading={false} />
    </div>
  )
}
