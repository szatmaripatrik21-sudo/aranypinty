import { motion, useReducedMotion } from 'motion/react'
import './DeliveryStrip.css'
import { EASE, viewport } from '../utils/animations'
import woltLogo    from '../assets/wolt.png'
import foodaraLogo from '../assets/foodora.jpg'

export default function DeliveryStrip() {
  const prefersReduced = useReducedMotion()

  const reveal = prefersReduced ? {} : {
    initial:     { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0  },
    viewport,
    transition:  { duration: 0.68, ease: EASE },
  }

  return (
    <section className="delivery-strip" id="rendeles">
      <div className="container">
        <motion.div className="delivery-strip__card" {...reveal}>
          <div className="delivery-strip__text">
            <span className="delivery-strip__label">Online rendelés</span>
            <h3 className="delivery-strip__title">Otthonról is rendelhetsz</h3>
            <p className="delivery-strip__sub">
              Az Aranypinty kedvenceid Wolton és Foodorán keresztül is elérhetők.
            </p>
          </div>

          <div className="delivery-strip__logos">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="delivery-logo"
              aria-label="Rendelés Wolton"
            >
              <img src={woltLogo} alt="Wolt" />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="delivery-logo"
              aria-label="Rendelés Foodorán"
            >
              <img src={foodaraLogo} alt="Foodora" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
