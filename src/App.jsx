import { useState, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import BottomNavigation from './components/BottomNavigation.jsx'
import AIChatbot from './components/AIChatbot.jsx'
import BackToTop from './components/BackToTop.jsx'
import SplashScreen from './components/SplashScreen.jsx'

import HomePage from './pages/HomePage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import ServicesPage from './pages/ServicesPage.jsx'
import ServiceDetailsPage from './pages/ServiceDetailsPage.jsx'
import GalleryPage from './pages/GalleryPage.jsx'
import BookingPage from './pages/BookingPage.jsx'
import BookingConfirmationPage from './pages/BookingConfirmationPage.jsx'
import PaymentPage from './pages/PaymentPage.jsx'
import PaymentSuccessPage from './pages/PaymentSuccessPage.jsx'
import PaymentFailurePage from './pages/PaymentFailurePage.jsx'
import BlogPage from './pages/BlogPage.jsx'
import BlogDetailsPage from './pages/BlogDetailsPage.jsx'
import ReviewsPage from './pages/ReviewsPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import MyBookingsPage from './pages/MyBookingsPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true)
  const location = useLocation()

  useEffect(() => {
    const t = setTimeout(() => setShowSplash(false), 2100)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="app">
      <AnimatePresence>
        {showSplash && <SplashScreen key="splash" />}
      </AnimatePresence>

      <ScrollToTop />
      <Navbar />

      <main>
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:id" element={<ServiceDetailsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/booking/confirmation/:id" element={<BookingConfirmationPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/payment/success" element={<PaymentSuccessPage />} />
          <Route path="/payment/failure" element={<PaymentFailurePage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:id" element={<BlogDetailsPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/my-bookings" element={<MyBookingsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <BottomNavigation />
      <AIChatbot />
      <BackToTop />
    </div>
  )
}
