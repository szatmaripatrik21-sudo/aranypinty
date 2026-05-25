import { useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import './Gallery.css'
import Reveal from './Reveal'
import { staggerContainer, staggerItem } from '../utils/animations'
import food1     from '../assets/food.jpg'
import food2     from '../assets/food2.jpg'
import food3     from '../assets/food3.jpg'
import tableFood from '../assets/tablefulloffood.png'
import drink     from '../assets/drink.jpg'
import interior2 from '../assets/interior2.jpg'
import interior3 from '../assets/interior3.jpg'
import hero      from '../assets/hero.png'

const desktopImages = [
  { src: food1,     alt: 'Sós reggeli'          },
  { src: tableFood, alt: 'Teli asztal ételekkel' },
  { src: food2,     alt: 'Édes reggeli'          },
  { src: interior2, alt: 'Aranypinty belső tér'  },
  { src: drink,     alt: 'Kávé'                  },
  { src: food3,     alt: 'Brunch tányér'         },
  { src: interior3, alt: 'Szalon hangulat'       },
]

const allImages = [
  ...desktopImages,
  { src: hero, alt: 'Aranypinty' },
]

export default function Gallery() {
  const scrollRef = useRef(null)
  const prefersReduced = useReducedMotion()

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 290, behavior: 'smooth' })
    }
  }

  return (
    <section className="gallery" id="gallery">
      <Reveal className="gallery__header container">
        <span className="section-label">Képgaléria</span>
        <h2>Ételek, csészék, részletek</h2>
      </Reveal>

      {/* Desktop asymmetric grid — staggered reveal */}
      <div className="gallery__desktop">
        <motion.div
          className="gallery__grid"
          {...(!prefersReduced && {
            variants:    staggerContainer,
            initial:     'hidden',
            whileInView: 'visible',
            viewport:    { once: true, amount: 0.05 },
          })}
        >
          {desktopImages.map((img, idx) => (
            <motion.div
              key={idx}
              className={`gallery__item gallery__item--${idx}`}
              {...(!prefersReduced && { variants: staggerItem })}
            >
              <img src={img.src} alt={img.alt} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Mobile horizontal scroll — no reveal animation (user expects immediate content) */}
      <div className="gallery__mobile">
        <div className="gallery__mobile-scroll" ref={scrollRef}>
          {allImages.map((img, idx) => (
            <div key={idx} className="gallery__mobile-item">
              <img src={img.src} alt={img.alt} />
            </div>
          ))}
        </div>
        <button
          className="gallery__nav gallery__nav--prev"
          onClick={() => scroll(-1)}
          aria-label="Előző"
        >
          ‹
        </button>
        <button
          className="gallery__nav gallery__nav--next"
          onClick={() => scroll(1)}
          aria-label="Következő"
        >
          ›
        </button>
      </div>
    </section>
  )
}
