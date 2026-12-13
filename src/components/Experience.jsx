import { Briefcase } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { experience } from '../data/content.js'

export default function Experience() {
  return (
    <Section id="experience" eyebrow="04 / Experience" title="Internship experience" className="bg-ink-900/50">
      <div className="relative border-l border-volt-cyan/30 pl-8">
        {experience.map((e) => (
          <Reveal key={e.org}>
            <span className="absolute -left-[17px] flex h-8 w-8 items-center justify-center rounded-full border border-volt-cyan/50 bg-ink-900 text-volt-cyan">
              <Briefcase size={15} />
            </span>
            <div className="card">
              <p className="font-mono text-xs text-volt-cyan">{e.period}</p>
              <h3 className="mt-2 font-display text-xl text-white">{e.role}</h3>
              <p className="text-slate-300">
                {e.org} · <span className="text-slate-400">{e.unit}</span>
              </p>
              <p className="mt-4 rounded-lg border border-white/10 bg-ink-900/70 p-3 text-sm text-slate-300">{e.project}</p>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">{e.description}</p>
              {e.certificateNote && <p className="mt-3 text-sm leading-relaxed text-slate-400">{e.certificateNote}</p>}
              {e.certificate && (
                <a
                  href={e.certificate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 block max-w-md overflow-hidden rounded-xl border border-white/10"
                >
                  <img src={e.certificate} alt="Internship completion certificate, TiHAN-IIT Hyderabad and COEP Tech" loading="lazy" className="w-full" />
                </a>
              )}
              {e.certificate && <p className="mt-2 font-mono text-xs text-slate-500">Internship completion certificate (click to enlarge)</p>}
              <div className="mt-4 flex flex-wrap gap-2">
                {e.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
