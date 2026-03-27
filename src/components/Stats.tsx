import { animate, motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import './Stats.css'

function AnimatedNumber({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    const c = animate(0, value, {
      duration: 1.5,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setN(Math.round(v)),
    })
    return () => c.stop()
  }, [inView, value])

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  )
}

const rows = [
  { label: 'Years in fitness retail', value: 20, suffix: '+' },
  { label: 'Product categories', value: 12, suffix: '+' },
  { label: 'Happy facility partners', value: 500, suffix: '+' },
]

export function Stats() {
  return (
    <section className="stats" aria-labelledby="stats-heading">
      <motion.div
        className="stats__inner"
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 id="stats-heading" className="stats__title">
          Built for heavy use
        </h2>
        <p className="stats__sub">
          Cardio, strength, and accessories — same DNA as the live site, with a bolder
          visual language for your approval.
        </p>
        <ul className="stats__list">
          {rows.map((r) => (
            <li key={r.label} className="stats__row">
              <span className="stats__num">
                <AnimatedNumber value={r.value} suffix={r.suffix} />
              </span>
              <span className="stats__label">{r.label}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
