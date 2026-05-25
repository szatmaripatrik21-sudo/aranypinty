import { motion, useReducedMotion } from 'motion/react'
import './Atmosphere.css'
import { EASE, viewport } from '../utils/animations'
import interiorImg from '../assets/interior2.jpg'

export default function Atmosphere() {
  const prefersReduced = useReducedMotion()

  const fromLeft = prefersReduced ? {} : {
    initial:     { opacity: 0, x: -28 },
    whileInView: { opacity: 1, x: 0   },
    viewport,
    transition:  { duration: 0.72, ease: EASE },
  }

  const fromRight = prefersReduced ? {} : {
    initial:     { opacity: 0, x: 28 },
    whileInView: { opacity: 1, x: 0  },
    viewport,
    transition:  { duration: 0.72, ease: EASE, delay: 0.14 },
  }

  return (
    <section className="atmosphere" id="about">
      <div className="container">
        <div className="atmosphere__grid">
          <motion.div className="atmosphere__image" {...fromLeft}>
            <img src={interiorImg} alt="Aranypinty belső tér" />
          </motion.div>
          <motion.div className="atmosphere__text" {...fromRight}>
            <span className="section-label">Hangulat</span>
            <h2>Régi pesti szalon, mai reggelikkel</h2>
            <p>
              Az Aranypinty egy sarok a Puskin utcában, ahol a reggel más ritmusban telik.
              Antik bútorok, kézzel festett falak, porceláncsészék és meleg fények — Budapest
              egy megőrzött hangulata, ami még él.
            </p>
            <p className="atmosphere__body2">
              Nem egy franchise, nem egy lánc. Egy hely, ahol ismerős az arc a pultnál,
              és ahol az ételek olyanok, mintha valaki otthon készítette volna őket.
            </p>
            <blockquote className="atmosphere__quote">
              „Egy hely, ahol érdemes lassítani."
            </blockquote>
            <div className="atmosphere__divider" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
