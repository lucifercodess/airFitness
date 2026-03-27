import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getProductBySlug } from '../data/products'
import { Footer } from '../components/Footer'
import './ProductPage.css'

export function ProductPage() {
  const { slug } = useParams<{ slug: string }>()
  const product = slug ? getProductBySlug(slug) : undefined

  if (!product) {
    return (
      <div className="product-page product-page--missing">
        <p>Product not found.</p>
        <Link to="/">Back to home</Link>
      </div>
    )
  }

  return (
    <div className="product-page">
      <header className="product-page__bar">
        <Link to="/" className="product-page__back">
          ← Back to home
        </Link>
        <span className="product-page__crumb">{product.tag}</span>
      </header>

      <motion.article
        className="product-page__article"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div className="product-page__media">
          <motion.div
            className="product-page__frame"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <img src={product.image} alt={product.title} className="product-page__img" />
          </motion.div>
        </div>

        <div className="product-page__body">
          <p className="product-page__eyebrow">{product.code}</p>
          <h1 className="product-page__title">{product.title}</h1>
          <p className="product-page__lead">{product.shortDescription}</p>
          <p className="product-page__desc">{product.description}</p>

          <h2 className="product-page__h2">Highlights</h2>
          <ul className="product-page__list">
            {product.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>

          <h2 className="product-page__h2">Specifications</h2>
          <dl className="product-page__specs">
            {product.specs.map((s) => (
              <div key={s.label} className="product-page__spec-row">
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>

          <div className="product-page__cta">
            <Link to="/#contact" className="product-page__btn">
              Enquire about this model
            </Link>
          </div>
        </div>
      </motion.article>

      <Footer />
    </div>
  )
}
