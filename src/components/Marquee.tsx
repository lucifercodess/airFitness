import { motion } from 'framer-motion'
import './Marquee.css'

const items = [
  'AC motorised treadmills',
  'Spin & air bikes',
  'Curve treadmills',
  'Strength benches & racks',
  'Delivery & service',
  'Zirakpur showroom',
]

export function Marquee() {
  const doubled = [...items, ...items]

  return (
    <div className="marquee" aria-hidden>
      <motion.div
        className="marquee__track"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      >
        {doubled.map((text, i) => (
          <span key={`${text}-${i}`} className="marquee__item">
            {text}
            <span className="marquee__dot">◆</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
