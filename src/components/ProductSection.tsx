import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './ProductSection.css'
import type { ProductCard } from '../data/products'

type Props = {
  id: string
  eyebrow: string
  title: string
  subtitle: string
  products: ProductCard[]
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
}

function ProductCardInner({ p }: { p: ProductCard }) {
  const hasLink = Boolean(p.slug)

  const inner = (
    <>
      <div className="product-card__shine" />
      {p.image ? (
        <div className="product-card__thumb">
          <img src={p.image} alt={p.title} width={400} height={300} loading="lazy" />
        </div>
      ) : (
        <div className="product-card__placeholder" aria-hidden />
      )}
      <span className="product-card__tag">{p.tag}</span>
      <h3 className="product-card__name">{p.title}</h3>
      <span className="product-card__code">{p.code}</span>
      <span className="product-card__link">{hasLink ? 'View details →' : 'Enquire at showroom →'}</span>
    </>
  )

  if (hasLink) {
    return (
      <Link to={`/product/${p.slug}`} className="product-card product-card--interactive">
        {inner}
      </Link>
    )
  }

  return <div className="product-card">{inner}</div>
}

export function ProductSection({ id, eyebrow, title, subtitle, products }: Props) {
  return (
    <section id={id} className="product-section">
      <div className="product-section__head">
        <motion.span
          className="product-section__eyebrow"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          {eyebrow}
        </motion.span>
        <motion.h2
          className="product-section__title"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {title}
        </motion.h2>
        <motion.p
          className="product-section__sub"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {subtitle}
        </motion.p>
      </div>

      <motion.ul
        className="product-section__grid"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-40px' }}
      >
        {products.map((p) => (
          <motion.li key={p.code} className="product-section__cell" variants={item}>
            <ProductCardInner p={p} />
          </motion.li>
        ))}
      </motion.ul>
    </section>
  )
}
