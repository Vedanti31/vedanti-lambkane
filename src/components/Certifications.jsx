import { Award, ExternalLink } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { certifications } from '../data/content.js'

export default function Certifications() {
  return (
    <Section id="certifications" eyebrow="06 / Certifications" title="Certifications" className="bg-ink-900/50">
      <div className="grid gap-5 md:grid-cols-2">
        {certifications.map((c) => (
          <Reveal key={c.title}>
            <div className="card h-full">
              <div className="flex items-start justify-between gap-4">
                <span className="rounded-lg bg-volt/15 p-2.5 text-volt-cyan">
                  <Award size={24} />
                </span>
                <span className="rounded-full border border-volt-cyan/40 px-3 py-1 font-mono text-xs text-volt-cyan">
                  {c.provider} {c.badge}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl text-white">{c.title}</h3>
              <p className="mt-1 font-mono text-sm text-slate-400">Aggregate score: {c.score}</p>
              {c.period && <p className="mt-1 font-mono text-xs text-slate-500">{c.period}</p>}
              {c.breakdown && <p className="mt-1 font-mono text-xs text-slate-500">{c.breakdown}</p>}
              <p className="mt-4 text-sm leading-relaxed text-slate-400">{c.description}</p>
              {c.preview && (
                <a href={c.file} target="_blank" rel="noopener noreferrer" className="mt-5 block overflow-hidden rounded-xl border border-white/10">
                  <img src={c.preview} alt={`${c.title} certificate preview`} loading="lazy" className="w-full" />
                </a>
              )}
              {c.file ? (
                <a href={c.file} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-6">
                  View certificate (PDF) <ExternalLink size={15} />
                </a>
              ) : (
                <p className="mt-6 rounded-lg border border-dashed border-white/15 p-3 text-xs text-slate-500">
                  Certificate file to be added. Put the PDF in <code className="text-slate-300">public/assets/</code> and set
                  its path in <code className="text-slate-300">src/data/content.js</code>.
                </p>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
