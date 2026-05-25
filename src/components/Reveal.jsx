import { motion, useReducedMotion } from 'motion/react'
import { EASE } from '../utils/animations'

const presets = {
  up:    { hidden: { opacity: 0, y: 20  }, visible: { opacity: 1, y: 0  } },
  left:  { hidden: { opacity: 0, x: -26 }, visible: { opacity: 1, x: 0  } },
  right: { hidden: { opacity: 0, x: 26  }, visible: { opacity: 1, x: 0  } },
  fade:  { hidden: { opacity: 0          }, visible: { opacity: 1         } },
}

/**
 * Wraps children in a scroll-triggered motion element.
 * Respects prefers-reduced-motion — renders a plain element with no animation when on.
 */
export default function Reveal({
  children,
  as = 'div',
  direction = 'up',
  delay = 0,
  duration = 0.6,
  amount = 0.15,
  className,
  style,
}) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    const Tag = as
    return <Tag className={className} style={style}>{children}</Tag>
  }

  const MotionTag = motion[as]

  return (
    <MotionTag
      className={className}
      style={style}
      variants={presets[direction]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      transition={{ duration, ease: EASE, delay }}
    >
      {children}
    </MotionTag>
  )
}
