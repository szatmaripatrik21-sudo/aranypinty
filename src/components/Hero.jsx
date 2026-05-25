import { motion, useReducedMotion } from 'motion/react'
import './Hero.css'
import heroImg from '../assets/usethisashero.jpg'
import { EASE } from '../utils/animations'

export default function Hero() {
  const prefersReduced = useReducedMotion()

  function item(delay) {
    if (prefersReduced) return {}
    return {
      initial:    { opacity: 0, y: 20 },
      animate:    { opacity: 1, y: 0  },
      transition: { duration: 0.78, ease: EASE, delay },
    }
  }


  return (
    <section className="hero">
      <div className="hero__bg">
        <img src={heroImg} alt="Aranypinty belső tér" />
        <div className="hero__overlay" />
      </div>

      <div className="hero__inner">
        <div className="hero__card">
          <motion.span {...item(0.06)} className="hero__location-label">Palotanegyed · VIII. kerület</motion.span>
          <motion.h1   {...item(0.14)} className="hero__title">Aranypinty</motion.h1>
          <motion.div  {...item(0.21)} className="hero__rule" />
          <motion.p    {...item(0.28)} className="hero__subtitle">
            Reggelik, kávé és régi pesti hangulat
          </motion.p>
          <motion.p    {...item(0.36)} className="hero__description">
            Egy nyugodt hely a Palotanegyedben, ahol a reggel lassabban indul, a kávé erősebb, az ételek pedig otthonosak.
          </motion.p>
          <motion.div  {...item(0.44)} className="hero__buttons">
            <a href="#menu"    className="hero-btn hero-btn--primary">Étlap</a>
            <a href="#rendeles" className="hero-btn hero-btn--secondary">Rendelés</a>
          </motion.div>
          <motion.div  {...item(0.54)} className="hero__meta">
            <span>Reggeli</span>
            <span className="hero__meta-dot">·</span>
            <span>Kávé</span>
            <span className="hero__meta-dot">·</span>
            <span>Házi desszertek</span>
            <span className="hero__meta-dot">·</span>
            <span>Puskin utca 22.</span>
          </motion.div>
          <motion.p {...item(0.61)} className="hero__hours-note">
            Nyitva: H–P 8:00–17:00 · Sz–V 9:00–16:00
          </motion.p>
          <motion.p {...item(0.68)} className="hero__order-hint">
            Rendelés:{' '}
            <a href="#rendeles">Wolt</a>
            {' · '}
            <a href="#rendeles">Foodora</a>
          </motion.p>
        </div>
      </div>

      <div className="hero__scroll-hint" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" strokeWidth="1.5"
             strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>

    </section>
  )
}
