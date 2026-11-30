import { Analytics } from '@vercel/analytics/react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import EventDetails from './components/EventDetails'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

function App() {
  return (
    <div className="site">
      <Analytics />
      <div className="scanlines" aria-hidden="true" />
      <div className="arcade-bg" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <About />
        <EventDetails />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}

export default App
