import { motion } from 'framer-motion'
import { useState } from 'react'
import './Contact.css'

export function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="contact">
      <div className="contact__inner">
        <motion.div
          className="contact__intro"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="contact__eyebrow">Contact</span>
          <h2 className="contact__title">Visit the showroom</h2>
          <p className="contact__text">
            Showroom No. 37, Silver City, Main, Ambala – Chandigarh Expy, opposite Motia
            Homes, Zirakpur, Punjab 140603
          </p>
          <ul className="contact__details">
            <li>
              <span className="contact__label">Phone</span>
              <a href="tel:+919988077448">+91-99880-77448</a>
            </li>
            <li>
              <span className="contact__label">Email</span>
              <a href="mailto:Airfitness8@gmail.com">Airfitness8@gmail.com</a>
            </li>
          </ul>
        </motion.div>

        <motion.form
          className="contact__form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          {sent ? (
            <p className="contact__success" role="status">
              Thanks — this is a demo form. Your real site will connect to email or CRM.
            </p>
          ) : (
            <>
              <label className="contact__field">
                <span>Name</span>
                <input type="text" name="name" required placeholder="Your name" />
              </label>
              <label className="contact__field">
                <span>Email</span>
                <input type="email" name="email" required placeholder="you@email.com" />
              </label>
              <label className="contact__field contact__field--full">
                <span>Message</span>
                <textarea name="message" rows={4} placeholder="Equipment you need…" />
              </label>
              <button type="submit" className="contact__submit">
                Send message
              </button>
            </>
          )}
        </motion.form>
      </div>
    </section>
  )
}
