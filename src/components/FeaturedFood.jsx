import { motion, useReducedMotion } from 'motion/react'
import './FeaturedFood.css'
import Reveal from './Reveal'
import { staggerContainer, staggerItem, viewport } from '../utils/animations'
import food1 from '../assets/food.jpg'
import food2 from '../assets/food2.jpg'
import food3 from '../assets/food3.jpg'

const items = [
  {
    title: 'Sós reggeli',
    description: 'Friss, laktató, kényelmes tempójú reggeli egy jó kávé mellé.',
    image: food1,
    large: true,
  },
  {
    title: 'Édes reggeli',
    description: 'Könnyedebb, desszertesebb kezdés azoknak, akik lassan indítanák a napot.',
    image: food2,
    large: false,
  },
  {
    title: 'Brunch tányér',
    description: 'Az a fajta tányér, ami miatt nem csak kávéra ülsz be.',
    image: food3,
    large: false,
  },
]

export default function FeaturedFood() {
  const prefersReduced = useReducedMotion()

  return (
    <section className="featured-food" id="featured">
      <div className="container">
        <Reveal className="featured-food__header">
          <span className="section-label">Az asztalnál</span>
          <h2>Kedvencek az asztalról</h2>
          <p className="featured-food__subtitle">Nem díszletnek készülnek — ezekért ülnek be.</p>
        </Reveal>

        <motion.div
          className="featured-food__grid"
          {...(!prefersReduced && {
            variants:    staggerContainer,
            initial:     'hidden',
            whileInView: 'visible',
            viewport,
          })}
        >
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              className={`food-card${item.large ? ' food-card--large' : ''}`}
              {...(!prefersReduced && { variants: staggerItem })}
            >
              <div className="food-card__image">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="food-card__content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
