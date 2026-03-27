import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import './Header.css'

const links = [
  { to: '/#home', label: 'Home' },
  { to: '/#cardio', label: 'Cardio' },
  { to: '/#strength', label: 'Strength' },
  { to: '/#accessories', label: 'Accessories' },
  { to: '/#contact', label: 'Contact' },
]

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <motion.header
      className="header"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="header__inner">
        <Link to="/" className="header__logo">
          <span className="header__logo-mark">AIR</span>
          <span className="header__logo-text">Fitness</span>
        </Link>

        <nav className="header__nav" aria-label="Main">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="header__link">
              {l.label}
            </Link>
          ))}
        </nav>

        <Link to="/#contact" className="header__cta">
          Get quote
        </Link>

        <button
          type="button"
          className="header__burger"
          aria-expanded={open}
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={open ? 'header__burger-line is-open' : 'header__burger-line'} />
          <span className={open ? 'header__burger-line is-open' : 'header__burger-line'} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="header__mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35 }}
          >
            {links.map((l, i) => (
              <motion.div
                key={l.to}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={l.to}
                  className="header__mobile-link"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
