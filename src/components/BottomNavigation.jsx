import { NavLink } from 'react-router-dom'
import { FaHome, FaCut, FaImages, FaCalendarCheck, FaUser } from 'react-icons/fa'

const TABS = [
  { to: '/', label: 'Home', icon: FaHome, end: true },
  { to: '/services', label: 'Services', icon: FaCut },
  { to: '/gallery', label: 'Gallery', icon: FaImages },
  { to: '/booking', label: 'Booking', icon: FaCalendarCheck },
  { to: '/profile', label: 'Profile', icon: FaUser },
]

export default function BottomNavigation() {
  return (
    <nav className="bottom-nav">
      {TABS.map((tab) => {
        const Icon = tab.icon
        return (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.end}
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            <Icon className="b-icon" />
            <span>{tab.label}</span>
          </NavLink>
        )
      })}
    </nav>
  )
}
