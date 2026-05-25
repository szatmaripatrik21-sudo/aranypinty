import { motion, useReducedMotion } from 'motion/react'
import './Contact.css'
import Reveal from './Reveal'
import { EASE, viewport } from '../utils/animations'

const MAPS_EMBED = 'https://www.google.com/maps?q=Puskin%20utca%2022%2C%201088%20Budapest&output=embed'
const MAPS_LINK  = 'https://www.google.com/maps/search/?api=1&query=Puskin%20utca%2022%2C%201088%20Budapest'

export default function Contact() {
  const prefersReduced = useReducedMotion()

  const fromLeft = prefersReduced ? {} : {
    initial:     { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0  },
    viewport,
    transition:  { duration: 0.68, ease: EASE },
  }

  const fromRight = prefersReduced ? {} : {
    initial:     { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0  },
    viewport,
    transition:  { duration: 0.68, ease: EASE, delay: 0.14 },
  }

  return (
    <section className="contact" id="contact">
      <div className="container">
        <Reveal className="contact__header">
          <span className="section-label">Elérhetőség</span>
          <h2>Keress minket</h2>
          <p className="contact__header-sub">Szívesen várunk reggeltől délutánig.</p>
        </Reveal>

        <div className="contact__grid">
          {/* ── Left: contact info ── */}
          <motion.div className="contact__info" {...fromLeft}>
            <div className="contact__address-block">
              <span className="contact__info-label">Cím</span>
              <p className="contact__address-text">1088 Budapest,<br />Puskin utca 22.</p>
            </div>

            <div className="contact__hours-block">
              <span className="contact__info-label">Nyitvatartás</span>
              <ul className="contact__hours-list">
                <li>
                  <span className="contact__hours-day">Hétfő – Péntek</span>
                  <span className="contact__hours-time">8:00 – 17:00</span>
                </li>
                <li>
                  <span className="contact__hours-day">Szombat – Vasárnap</span>
                  <span className="contact__hours-time">9:00 – 16:00</span>
                </li>
              </ul>
            </div>

            <div className="contact__phone-block">
              <span className="contact__info-label">Telefon</span>
              <a href="tel:+36301234567" className="contact__phone-link">+36 30 123 4567</a>
            </div>

            <div className="contact__buttons">
              <a
                href={MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-btn contact-btn--primary"
              >
                Útvonalterv
              </a>
              <a
                href="mailto:hello@aranypinty.hu"
                className="contact-btn contact-btn--outline"
              >
                Írj nekünk
              </a>
            </div>

            <div className="contact__order-block">
              <span className="contact__info-label">Rendelés</span>
              <p className="contact__order-note">
                <a href="#" target="_blank" rel="noopener noreferrer">Wolt</a>
                {' • '}
                <a href="#" target="_blank" rel="noopener noreferrer">Foodora</a>
              </p>
            </div>
          </motion.div>

          {/* ── Right: embedded map ── */}
          <motion.div className="contact__map" {...fromRight}>
            <iframe
              src={MAPS_EMBED}
              title="Aranypinty helyszín – Puskin utca 22, Budapest"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="contact__map-link"
            >
              Megnyitás Google Térképen →
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
