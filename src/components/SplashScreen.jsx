import { motion } from 'framer-motion'
import config from '../config'

export default function SplashScreen() {
  return (
    <motion.div
      className="splash"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
      style={{ position: 'fixed', inset: 0, zIndex: 3000 }}
    >
      <motion.img
        src="/logo.svg"
        alt="Glamour World"
        className="logo-big"
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      />
      <motion.div
        className="name"
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        {config.salon.name}
      </motion.div>
      <motion.div
        className="sub"
        initial={{ y: 12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.45, duration: 0.6 }}
      >
        {config.salon.subtitle}
      </motion.div>
      <div className="loader" />
    </motion.div>
  )
}
