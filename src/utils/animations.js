// Shared animation constants used across all components

export const EASE = [0.22, 1, 0.36, 1]

// Standard scroll-reveal viewport config
export const viewport = { once: true, amount: 0.15 }

// Variant presets
export const fadeUp = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0  },
}

export const fadeLeft = {
  hidden:  { opacity: 0, x: -26 },
  visible: { opacity: 1, x: 0   },
}

export const fadeRight = {
  hidden:  { opacity: 0, x: 26 },
  visible: { opacity: 1, x: 0  },
}

// Stagger container — wraps a list of staggerItem children
export const staggerContainer = {
  hidden:  {},
  visible: {
    transition: {
      staggerChildren: 0.13,
      delayChildren:   0.06,
    },
  },
}

// Each staggered child
export const staggerItem = {
  hidden:  { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: EASE },
  },
}
