import { Hero } from '../components/Hero'
import { Marquee } from '../components/Marquee'
import { ProductSection } from '../components/ProductSection'
import { Stats } from '../components/Stats'
import { Contact } from '../components/Contact'
import { Footer } from '../components/Footer'
import { motion } from 'framer-motion'
import '../components/AboutStrip.css'
import { getProductsBySection } from '../data/products'

const accessories = [
  { title: 'Adjustable Dumbbell', code: 'AD 1', tag: 'Free weights' },
  { title: 'Dumbbell Rod', code: 'DR 1', tag: 'Accessory' },
  { title: 'Evost Rubber Weight Plate', code: 'RWP 3', tag: 'Plates' },
  { title: 'Evost TPU Dumbbells', code: 'TD 1', tag: 'Dumbbells' },
]

function AboutStrip() {
  return (
    <motion.section
      className="about-strip"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <p className="about-strip__text">
        Top gym equipment across cardio, strength, and accessories —{' '}
        <strong>certified products</strong>, hassle-free delivery, and service you can
        count on.
      </p>
    </motion.section>
  )
}

export function HomePage() {
  const cardio = getProductsBySection('cardio')
  const strength = getProductsBySection('strength')

  return (
    <>
      <main>
        <Hero />
        <Marquee />
        <AboutStrip />
        <ProductSection
          id="cardio"
          eyebrow="Cardio floor"
          title="Treadmills & bikes"
          subtitle="Motorised treadmills and exercise bikes for every budget — AC/DC lines, curve
          runners, spin, air, and recumbent options."
          products={cardio}
        />
        <ProductSection
          id="strength"
          eyebrow="Strength zone"
          title="Benches & racks"
          subtitle="Galaxy Series and more — racks, benches, and plate storage that stay stable
          when loads get heavy."
          products={strength}
        />
        <ProductSection
          id="accessories"
          eyebrow="Finish the setup"
          title="Weights & accessories"
          subtitle="Dumbbells, plates, and finishing kit so members never wait for gear."
          products={accessories}
        />
        <Stats />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
