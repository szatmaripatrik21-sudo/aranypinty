import { motion, useReducedMotion } from 'motion/react'
import './OrderSection.css'
import { EASE, viewport } from '../utils/animations'

export default function OrderSection() {
  const prefersReduced = useReducedMotion()

  const reveal = prefersReduced ? {} : {
    initial:     { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0  },
    viewport,
    transition:  { duration: 0.65, ease: EASE },
  }

  return (
    <section className="order-section" id="order">
      <div className="container">
        <motion.div className="order-section__card" {...reveal}>
          <div className="order-section__text">
            <span className="order-section__label">Online rendelés</span>
            <h3 className="order-section__title">Otthonról rendelnél?</h3>
            <p className="order-section__sub">
              Aranypinty kedvencek Wolton és Foodorán keresztül is elérhetők.
            </p>
          </div>
          <div className="order-section__buttons">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="order-btn order-btn--wolt"
            >
              Rendelés Wolton →
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="order-btn order-btn--foodora"
            >
              Rendelés Foodorán →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
