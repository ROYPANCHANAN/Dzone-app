import Hero from '../components/Hero.jsx'
import About from '../components/About.jsx'
import Services from '../components/Services.jsx'
import Gallery from '../components/Gallery.jsx'
import OpeningHours from '../components/OpeningHours.jsx'
import Ranking from '../components/Ranking.jsx'
import Reviews from '../components/Reviews.jsx'
import Blog from '../components/Blog.jsx'
import Contact from '../components/Contact.jsx'

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services limit={8} />
      <Gallery limit={6} />
      <OpeningHours />
      <Ranking />
      <Reviews />
      <Blog limit={4} />
      <Contact />
    </>
  )
}
