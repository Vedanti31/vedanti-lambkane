import { useEffect, useRef } from 'react'
import {
  Award,
  Briefcase,
  Cpu,
  Download,
  FlaskConical,
  FolderKanban,
  GraduationCap,
  Home,
  Mail,
  User,
} from 'lucide-react'
import { nav, profile } from '../data/content.js'

const icons = {
  home: Home,
  about: User,
  skills: Cpu,
  projects: FolderKanban,
  experience: Briefcase,
  research: FlaskConical,
  certifications: Award,
  education: GraduationCap,
  contact: Mail,
}

export default function TabBar({ active }) {
  const strip = useRef(null)
  const ids = nav.map(([, id]) => id)

  // Keep the active tab visible in the scrolling strip on small screens.
  useEffect(() => {
    const el = strip.current?.querySelector('[aria-selected="true"]')
    el?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' })
  }, [active])

  const onKeyDown = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    const i = ids.indexOf(active)
    const step = e.key === 'ArrowRight' ? 1 : -1
    window.location.hash = ids[(i + step + ids.length) % ids.length]
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink-950/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
        <a href="#home" className="font-display text-lg font-semibold text-white">
          Vedanti<span className="text-volt-cyan">.</span>Lambkane
        </a>
        <a
          href={profile.resume}
          download="Vedanti_Lambkane_Resume.pdf"
          className="inline-flex items-center gap-2 rounded-md border border-white/15 px-3 py-1.5 text-xs text-slate-200 transition hover:border-volt-cyan/60 hover:text-white"
        >
          <Download size={14} /> Resume
        </a>
      </div>
      <div className="border-t border-white/5 bg-ink-900/80">
        <div
          ref={strip}
          role="tablist"
          aria-label="Portfolio sections"
          onKeyDown={onKeyDown}
          className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {nav.map(([label, id]) => {
            const Icon = icons[id]
            const on = active === id
            return (
              <a
                key={id}
                id={`tab-${id}`}
                href={`#${id}`}
                role="tab"
                aria-selected={on}
                aria-controls={`panel-${id}`}
                tabIndex={on ? 0 : -1}
                className={`relative flex shrink-0 items-center gap-2 whitespace-nowrap px-4 py-3 text-sm transition ${
                  on ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                <Icon size={15} className={on ? 'text-volt-cyan' : ''} />
                {label}
                {on && (
                  <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-gradient-to-r from-volt to-volt-cyan" />
                )}
              </a>
            )
          })}
        </div>
      </div>
    </header>
  )
}
