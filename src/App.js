import './App.css'
import { Hero } from './components/Hero'
import { WeddingIntro } from './components/WeddingIntro'
import Timeline from './components/Timeline'
import { VenueSection } from './components/VenueSection'
import { SongRequest } from './components/SongRequest'
import { Footer } from './components/Footer'

function App() {
  return (
    <div className="w-screen min-h-screen">
      <Hero />
      <WeddingIntro />
      <VenueSection />
      <SongRequest />
      <Footer />
    </div>
  )
}

export default App
