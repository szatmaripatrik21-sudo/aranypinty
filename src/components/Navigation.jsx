import { useState, useEffect } from 'react'
import './Navigation.css'

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const cls = (base) => `${base}${scrolled ? ' nav--scrolled' : ''}`

  return (
    <>
      {/* Desktop nav */}
      <nav className={cls('nav nav--desktop')}>
        <a href="#" className="nav__logo">Aranypinty</a>
        <div className="nav__links">
          <a href="#menu">Étlap</a>
          <a href="#italok">Italok</a>
          <a href="#about">Hangulat</a>
          <a href="#rendeles">Rendelés</a>
          <a href="#contact">Kapcsolat</a>
        </div>
      </nav>

      {/* Mobile top bar */}
      <nav className={cls('nav nav--mobile')}>
        <a href="#" className="nav__logo">Aranypinty</a>
      </nav>
    </>
  )
}
