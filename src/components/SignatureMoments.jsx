import { motion, useReducedMotion } from 'motion/react'
import './SignatureMoments.css'
import Reveal from './Reveal'
import { staggerContainer, staggerItem, viewport } from '../utils/animations'

const moments = [
  {
    symbol: '✦',
    title: 'Porceláncsészés kávék',
    description: 'Antik csészékben, frissen főzve. Minden korty egy kis szertartás.',
  },
  {
    symbol: '◆',
    title: 'Békebeli reggelik',
    description: 'Friss tojások, sajtok, házi pékáruk. Az igazi reggeli, lassabban.',
  },
  {
    symbol: '✦',
    title: 'Házi desszertek',
    description: 'Naponta frissen sütött édességek. A pult mindig más, mindig csábító.',
  },
  {
    symbol: '◆',
    title: 'Szalonhangulat',
    description: 'Velvet párnák, régi képek, meleg fények. Régi Budapest, ahogy volt.',
  },
]

export default function SignatureMoments() {
  const prefersReduced = useReducedMotion()

  return (
    <section className="moments" id="moments">
      <div className="container">
        <Reveal className="moments__header">
          <span className="section-label">Miért érdemes betérni</span>
          <h2 className="moments__title">Amiért visszajárnak</h2>
        </Reveal>

        <motion.div
          className="moments__grid"
          {...(!prefersReduced && {
            variants:    staggerContainer,
            initial:     'hidden',
            whileInView: 'visible',
            viewport,
          })}
        >
          {moments.map((moment, idx) => (
            <motion.div
              key={idx}
              className="moment-card"
              {...(!prefersReduced && { variants: staggerItem })}
            >
              <div className="moment-card__symbol">{moment.symbol}</div>
              <h3>{moment.title}</h3>
              <p>{moment.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
