import { motion } from 'framer-motion'
import './Footer.css'

export function Footer() {
  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">AIR</span>
          <p className="footer__tagline">Fitness & Bikes — preview concept for airfitness.co.in</p>
        </div>
        <p className="footer__copy">© {new Date().getFullYear()} Sample layout — not the live site.</p>
      </div>
    </motion.footer>
  )
}
