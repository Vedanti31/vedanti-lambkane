import { GraduationCap } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { education } from '../data/content.js'

export default function Education() {
  return (
    <Section id="education" eyebrow="07 / Education" title="Education">
      <div className="relative border-l border-volt-cyan/30 pl-8">
        {education.map((e, i) => (
          <Reveal key={e.school} delay={i * 0.08} className="relative pb-8 last:pb-0">
            <span className="absolute -left-[41px] top-1 flex h-5 w-5 items-center justify-center rounded-full border border-volt-cyan/60 bg-ink-950 text-volt-cyan">
              <GraduationCap size={11} />
            </span>
            <p className="font-mono text-xs text-volt-cyan">{e.years}</p>
            <h3 className="mt-1 font-display text-lg text-white">{e.school}</h3>
            <p className="text-sm text-slate-400">
              {e.degree} · <span className="text-slate-200">{e.score}</span>
            </p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
