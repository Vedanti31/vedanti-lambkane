import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { profile } from '../data/content.js'

export function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  if (!show) return null
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-40 rounded-full border border-volt-cyan/40 bg-ink-900/90 p-3 text-volt-cyan shadow-lg backdrop-blur transition hover:bg-ink-800"
    >
      <ArrowUp size={18} />
    </button>
  )
}

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-sm text-slate-500 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.fullName}
        </p>
        <p className="font-mono text-xs">E&amp;TC Engineering · MIT Academy of Engineering, Pune</p>
        <a href={`mailto:${profile.email}`} className="text-slate-400 hover:text-volt-cyan">
          {profile.email}
        </a>
      </div>
    </footer>
  )
}
