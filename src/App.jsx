import { observeReveals } from './observeReveals'
import { useState, useEffect } from 'react'
import { HelmetProvider } from 'react-helmet-async'
import Header from './components/Header'
import LoadingScreen from './components/LoadingScreen'
import Hero from './components/Hero'
import BulkOfferings from './components/BulkOfferings'
import About from './components/About'
import Collaborations from './components/Collaborations'
import Location from './components/Location'
import Contact from './components/Contact'
import Footer from './components/Footer'
import SEO from './components/SEO'
import LegalModal from './components/LegalModal'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [legalModal, setLegalModal] = useState({ open: false, type: null })

  useEffect(() => {

    const stopReveals = observeReveals(document.querySelectorAll('[data-rise], #hero .intro, .footer-edge'))

    // Check for saved theme preference
    const savedTheme = localStorage.getItem('darkMode')
    if (savedTheme === 'true') {
      setDarkMode(true)
      document.documentElement.classList.add('dark')
    }

    return stopReveals
  }, [])

  const toggleDarkMode = () => {
    const newMode = !darkMode
    setDarkMode(newMode)
    localStorage.setItem('darkMode', newMode.toString())
    if (newMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  return (
    <HelmetProvider>
      <SEO />
      <div className="relative min-h-screen text-slate-800 dark:text-slate-100 transition-colors duration-500">

        <LoadingScreen />
        <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        <main className="relative z-10">
          <Hero />
          <BulkOfferings />
          <About />
          <Collaborations />
          <Location />
          <Contact />
          <div className="footer-edge" aria-hidden="true" />
        </main>
        <Footer
          onOpenPrivacy={() => setLegalModal({ open: true, type: 'privacy' })}
          onOpenTerms={() => setLegalModal({ open: true, type: 'terms' })}
        />
        <LegalModal
          isOpen={legalModal.open}
          type={legalModal.type}
          onClose={() => setLegalModal({ open: false, type: null })}
        />
      </div>
    </HelmetProvider>
  )
}

export default App
