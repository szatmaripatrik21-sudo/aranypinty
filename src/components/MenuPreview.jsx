import { motion, useReducedMotion } from 'motion/react'
import './MenuPreview.css'
import Reveal from './Reveal'
import { staggerContainer, staggerItem, viewport } from '../utils/animations'

const menuData = [
  {
    id: 'pekaru',
    title: 'Friss pékáru',
    items: [
      { name: 'Sima croissant', price: '990 Ft' },
      { name: 'Sima belga gofri', price: '990 Ft' },
      { name: 'Vaj / lekvár / Nutella / banán', price: '+550 Ft', note: 'feltét' },
      { name: 'Tejszínhab / méz', price: '+300 Ft', note: 'feltét' },
    ],
  },
  {
    id: 'desszertek',
    title: 'Desszertek',
    items: [
      { name: 'Gesztenyepüré tejszínhabbal', price: '2 390 Ft' },
      { name: 'Aranypinty croissant mascarponéval és bogyós gyümölccsel', price: '2 390 Ft' },
      { name: 'Belga gofri gyümölcsraguval és tejszínhabbal', price: '2 390 Ft' },
    ],
  },
  {
    id: 'forroitalok',
    title: 'Forró italok',
    items: [
      { name: 'Espresso / Ristretto / Lungo / Americano', price: '890 Ft' },
      { name: 'Cappuccino / Cortado', price: '990 Ft' },
      { name: 'Latte macchiato', price: '1 090 Ft' },
      { name: 'Flat white', price: '1 590 Ft' },
      { name: 'Gingerbread latte', price: '1 690 Ft' },
      { name: 'Házi forró csokoládé tejszínhabbal', price: '1 490 Ft' },
    ],
  },
  {
    id: 'frissitalok',
    title: 'Friss italok',
    items: [
      { name: 'Klasszikus limonádé 0.3 l', price: '1 090 Ft' },
      { name: 'Gyümölcsös limonádé 0.3 l', price: '1 290 Ft' },
      { name: 'Házi jegestea 0.3 l', price: '1 290 Ft' },
      { name: 'Frissen facsart narancslé 0.2 l', price: '1 580 Ft' },
      { name: 'Espresso tonic', price: '1 780 Ft' },
    ],
  },
  {
    id: 'snackek',
    title: 'Délutáni snackek',
    items: [
      { name: 'Pogácsa', price: '990 Ft / db' },
      { name: 'Grissini', price: '990 Ft / adag' },
      { name: 'Olivabogyó', price: '990 Ft / adag' },
      { name: 'Camembert mézzel, dióval és szőlővel', price: '3 480 Ft' },
      { name: 'Sonkás-sajtos croissant szendvics salátaágyon', price: '2 880 Ft' },
    ],
  },
]

export default function MenuPreview() {
  const prefersReduced = useReducedMotion()

  return (
    <section className="menu-preview" id="menu">
      <div className="container">
        <Reveal className="menu-preview__header">
          <span className="section-label">Étlap</span>
          <h2>Étlap, kézzel festett hangulatban</h2>
        </Reveal>

        <motion.div
          className="menu-preview__grid"
          {...(!prefersReduced && {
            variants:    staggerContainer,
            initial:     'hidden',
            whileInView: 'visible',
            viewport,
          })}
        >
          {menuData.map((category) => (
            <motion.div
              key={category.id}
              className="menu-card"
              {...(!prefersReduced && { variants: staggerItem })}
            >
              <div className="menu-card__corner menu-card__corner--tl" />
              <div className="menu-card__corner menu-card__corner--tr" />
              <h3 className="menu-card__title">{category.title}</h3>
              <ul className="menu-card__list">
                {category.items.map((item, idx) => (
                  <li key={idx} className="menu-item">
                    <span className="menu-item__name">
                      {item.name}
                      {item.note && <em className="menu-item__note"> · {item.note}</em>}
                    </span>
                    <span className="menu-item__dots" aria-hidden="true" />
                    <span className="menu-item__price">{item.price}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <Reveal delay={0.08} className="menu-preview__cta">
          <a href="#" className="btn--menu-cta">Teljes étlap megtekintése</a>
        </Reveal>
      </div>
    </section>
  )
}
