import { CheckCircle2 } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { about } from '../data/content.js'

export default function About() {
  return (
    <Section id="about" eyebrow="01 / About" title="Building from logic gates to learning systems">
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <Reveal className="space-y-4 leading-relaxed text-slate-400">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <dl className="grid grid-cols-2 gap-4 pt-4">
            {about.facts.map(([k, v]) => (
              <div key={k} className="rounded-xl border border-white/10 bg-ink-800/60 p-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-volt-cyan">{k}</dt>
                <dd className="mt-1 text-sm text-white">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="card">
            <h3 className="font-display text-lg text-white">Focus areas</h3>
            <ul className="mt-4 space-y-3">
              {about.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-sm text-slate-300">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-volt-cyan" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
