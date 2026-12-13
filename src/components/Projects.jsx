import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ImageIcon, X } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import Flow from './Flow.jsx'
import { projects } from '../data/content.js'

function List({ title, items }) {
  return (
    <div>
      <h4 className="font-mono text-xs uppercase tracking-wider text-volt-cyan">{title}</h4>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-300">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  )
}

function Block({ title, children }) {
  return (
    <div>
      <h4 className="font-mono text-xs uppercase tracking-wider text-volt-cyan">{title}</h4>
      <p className="mt-2 text-sm leading-relaxed text-slate-300">{children}</p>
    </div>
  )
}

function Modal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-white/10 bg-ink-900 p-6 sm:rounded-3xl sm:p-8"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-volt-cyan">{project.meta}</p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-white">{project.title}</h3>
          </div>
          <button onClick={onClose} aria-label="Close project details" className="rounded-md p-2 text-slate-400 hover:text-white">
            <X size={22} />
          </button>
        </div>
        <div className="mt-6 space-y-6">
          <Block title="Project overview">{project.overview}</Block>
          <Block title="Problem statement">{project.problem}</Block>
          {project.flow && (
            <div>
              <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-volt-cyan">System flow</h4>
              <Flow steps={project.flow} note={project.flowNote} />
            </div>
          )}
          <List title="Objectives" items={project.objectives} />
          <List title="Methodology" items={project.methodology} />
          <List title="Key features" items={project.features} />
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-volt-cyan">Technologies used</h4>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <Block title="My contribution">{project.contributions}</Block>
          <Block title="Results">
            {project.results || 'Results will be added here once measured outcomes are available.'}
          </Block>
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-volt-cyan">Media (to be added)</h4>
            <div className="mt-2 grid grid-cols-2 gap-3">
              {project.placeholders.map((p) => (
                <div
                  key={p}
                  className="flex aspect-video items-center justify-center gap-2 rounded-xl border border-dashed border-white/15 bg-ink-800/60 px-2 text-center text-xs text-slate-500"
                >
                  <ImageIcon size={16} className="shrink-0" /> {p}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)
  return (
    <Section id="projects" eyebrow="03 / Projects" title="Featured projects">
      <div className="grid gap-5 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.08}>
            <button
              onClick={() => setSelected(p)}
              className="card group flex h-full w-full flex-col text-left hover:-translate-y-1"
              aria-haspopup="dialog"
            >
              <p className="font-mono text-xs text-volt-cyan">{String(i + 1).padStart(2, '0')} · {p.meta}</p>
              <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-white">{p.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{p.short}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tech.slice(0, 4).map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
              <span className="mt-5 inline-flex items-center gap-1 text-sm text-volt-cyan">
                View details <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </button>
          </Reveal>
        ))}
      </div>
      <AnimatePresence>{selected && <Modal project={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
    </Section>
  )
}
