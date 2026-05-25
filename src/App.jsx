import './App.css'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import FeaturedFood from './components/FeaturedFood'
import DeliveryStrip from './components/DeliveryStrip'
import MenuPreview from './components/MenuPreview'
import DrinkSection from './components/DrinkSection'
import Atmosphere from './components/Atmosphere'
import SignatureMoments from './components/SignatureMoments'
import Gallery from './components/Gallery'
import Contact from './components/Contact'

function App() {
  return (
    <>
      <Navigation />
      <Hero />
      <FeaturedFood />
      <DeliveryStrip />
      <MenuPreview />
      <DrinkSection />
      <Atmosphere />
      <SignatureMoments />
      <Gallery />
      <Contact />

      <div className="mobile-cta">
        <a href="#menu" className="cta-menu">Étlap</a>
        <a href="#contact" className="cta-location">Útvonalterv</a>
      </div>
    </>
  )
}

export default App
