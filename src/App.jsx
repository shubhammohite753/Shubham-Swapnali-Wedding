import './App.css'
import { Hero } from './components/Hero'
import { WeddingIntro } from './components/WeddingIntro'
import { VenueSection } from './components/VenueSection'
import { Footer } from './components/Footer'
import PhotoMarquee from './components/PhotoMarquee'

function App() {
  return (
    <div className="w-full min-h-screen">
      <Hero />
      <WeddingIntro />
      <PhotoMarquee/>
      <VenueSection />
      <Footer />
    </div>
  )
}

export default App
