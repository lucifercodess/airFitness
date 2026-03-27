import { motion } from 'framer-motion'
import './Hero.css'

export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__bg">
        <motion.div
          className="hero__orb hero__orb--1"
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.35, 0.55, 0.35],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="hero__orb hero__orb--2"
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="hero__grid" />
      </div>

      <div className="hero__content">
        <motion.p
          className="hero__eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Zirakpur · Punjab · 20+ years
        </motion.p>

        <motion.h1
          className="hero__title"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="hero__line">Fitness &</span>
          <span className="hero__line hero__line--accent">Gym equipment</span>
        </motion.h1>

        <motion.p
          className="hero__sub"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Motorised treadmills, cardio bikes, strength rigs, and accessories — built for
          serious training floors.
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75 }}
        >
          <a href="#cardio" className="hero__btn hero__btn--primary">
            Explore range
          </a>
          <a href="#contact" className="hero__btn hero__btn--ghost">
            Book visit
          </a>
        </motion.div>

        <motion.div
          className="hero__stats"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.95 }}
        >
          {[
            { n: '500+', l: 'Installs' },
            { n: '24/7', l: 'Support' },
            { n: '100%', l: 'Certified' },
          ].map((s) => (
            <div key={s.l} className="hero__stat">
              <span className="hero__stat-num">{s.n}</span>
              <span className="hero__stat-label">{s.l}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        className="hero__scroll"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span>Scroll</span>
        <span className="hero__scroll-line" />
      </motion.div>
    </section>
  )
}
