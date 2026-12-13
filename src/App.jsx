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

    const observer = new IntersectionObserver(entries=>{
      for(const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('revealed')
        observer.unobserve(entry.target)
      }
    },{rootMargin:'0px 0px -5% 0px'})
    document.querySelectorAll('[data-rise]').forEach(el=>observer.observe(el))

    // Check for saved theme preference
    const savedTheme = localStorage.getItem('darkMode')
    if (savedTheme === 'true') {
      setDarkMode(true)
      document.documentElement.classList.add('dark')
    }

    return ()=>observer.disconnect()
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
