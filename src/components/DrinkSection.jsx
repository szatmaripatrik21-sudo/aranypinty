import { motion, useReducedMotion } from 'motion/react'
import './DrinkSection.css'
import { EASE, viewport } from '../utils/animations'
import drinkImg from '../assets/drink.jpg'

const highlights = [
  { name: 'Espresso',            price: '890 Ft'   },
  { name: 'Cappuccino',          price: '990 Ft'   },
  { name: 'Flat white',          price: '1 590 Ft' },
  { name: 'Forró csokoládé',     price: '1 490 Ft' },
  { name: 'Espresso tonic',      price: '1 780 Ft' },
  { name: 'Gyümölcsös limonádé', price: '1 290 Ft' },
]

export default function DrinkSection() {
  const prefersReduced = useReducedMotion()

  const fromLeft = prefersReduced ? {} : {
    initial:     { opacity: 0, x: -28 },
    whileInView: { opacity: 1, x: 0   },
    viewport,
    transition:  { duration: 0.65, ease: EASE },
  }

  const fromRight = prefersReduced ? {} : {
    initial:     { opacity: 0, x: 28 },
    whileInView: { opacity: 1, x: 0  },
    viewport,
    transition:  { duration: 0.65, ease: EASE, delay: 0.12 },
  }

  return (
    <section className="drink-section" id="italok">
      <div className="container">
        <div className="drink-section__grid">
          <motion.div className="drink-section__image" {...fromLeft}>
            <img src={drinkImg} alt="Habos kávé és jeges frissítők" />
          </motion.div>

          <motion.div className="drink-section__content" {...fromRight}>
            <span className="section-label">Italok</span>
            <h2>Habos kávék, nyugodt délutánok</h2>
            <p>
              Espresso, tejeskávék, jeges frissítők és krémes kávék — amikor nem sietsz
              sehova, csak jól esik leülni egy pillanatra.
            </p>

            <div className="drink-section__menu">
              {highlights.map((item, idx) => (
                <div key={idx} className="drink-row">
                  <span className="drink-row__name">{item.name}</span>
                  <span className="drink-row__dots" aria-hidden="true" />
                  <span className="drink-row__price">{item.price}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
