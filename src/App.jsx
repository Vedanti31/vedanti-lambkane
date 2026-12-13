import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Pager from './components/Pager.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Experience from './components/Experience.jsx'
import Research from './components/Research.jsx'
import Certifications from './components/Certifications.jsx'
import Education from './components/Education.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { nav } from './data/content.js'

const panels = {
  home: Hero,
  about: About,
  skills: Skills,
  projects: Projects,
  experience: Experience,
  research: Research,
  certifications: Certifications,
  education: Education,
  contact: Contact,
}
const ids = nav.map(([, id]) => id)

// The address-bar hash (#projects) decides which tab is open, so every tab is linkable.
const readHash = () => {
  const h = window.location.hash.replace('#', '')
  return ids.includes(h) ? h : 'home'
}

export default function App() {
  const [tab, setTab] = useState(readHash)

  useEffect(() => {
    const onHash = () => {
      setTab(readHash())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    const title = nav.find(([, id]) => id === tab)?.[0]
    document.title = tab === 'home' ? 'Vedanti Lambkane | FPGA, Digital Design & Embedded Systems' : `${title} | Vedanti Lambkane`
  }, [tab])

  const Panel = panels[tab]

  // Soft cyan glow that follows the pointer (mouse devices only, see .spotlight in index.css).
  const moveGlow = (e) => {
    e.currentTarget.style.setProperty('--mx', `${e.clientX}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY}px`)
  }

  return (
    <div className="circuit-bg spotlight flex min-h-screen flex-col" onMouseMove={moveGlow}>
      <Navbar active={tab} />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            role="tabpanel"
            id={`panel-${tab}`}
            aria-labelledby={`tab-${tab}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <Panel />
            <Pager active={tab} />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}
