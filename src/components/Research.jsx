import { CalendarDays, FileText, ImageIcon, MapPin, Presentation, UserRound } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import Flow from './Flow.jsx'
import { research } from '../data/content.js'

function Fact({ icon: Icon, label, children }) {
  return (
    <div className="flex items-start gap-3">
      <Icon size={16} className="mt-1 shrink-0 text-volt-cyan" />
      <div>
        <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">{label}</p>
        <p className="text-sm text-slate-200">{children}</p>
      </div>
    </div>
  )
}

export default function Research() {
  return (
    <Section eyebrow="05 / Research" title="Research & publications">
      <Reveal>
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-ink-800 to-ink-900">
          <div className="flex flex-wrap items-center gap-3 border-b border-white/10 bg-volt/10 px-6 py-3">
            <Presentation size={18} className="text-volt-cyan" />
            <span className="font-mono text-xs uppercase tracking-wider text-sky-200">PCEMS 2026 · Presented paper</span>
            <span className="ml-auto rounded-full border border-volt-cyan/40 px-3 py-0.5 font-mono text-xs text-volt-cyan">
              Paper ID {research.paperId}
            </span>
          </div>
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <h3 className="font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">
                &ldquo;{research.title}&rdquo;
              </h3>
              <p className="mt-3 text-sm text-slate-300">{research.conference}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Fact icon={MapPin} label="Organized by">{research.organizer}</Fact>
                <Fact icon={CalendarDays} label="Presented">{research.date}</Fact>
                <Fact icon={UserRound} label="Mentor">{research.mentor}</Fact>
                <Fact icon={FileText} label="Authors">{research.authors}</Fact>
              </div>
              <p className="mt-6 text-sm leading-relaxed text-slate-400">{research.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {research.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <a
                href={research.certificate}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden rounded-2xl border border-white/10 transition hover:border-volt-cyan/50"
              >
                <img
                  src={research.certificate}
                  alt="PCEMS 2026 presentation certificate for the paper Brain Signal Analysis for Classification of Motor Imagery"
                  loading="lazy"
                  className="w-full transition duration-300 group-hover:scale-[1.02]"
                />
              </a>
              <p className="mt-2 font-mono text-xs text-slate-500">PCEMS 2026 presentation certificate (click to enlarge)</p>
            </div>
          </div>
          <div className="border-t border-white/10 p-6 sm:p-8">
            <h4 className="mb-3 font-mono text-xs uppercase tracking-wider text-volt-cyan">Method at a glance</h4>
            <Flow steps={research.pipeline} />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {research.placeholders.map((p, i) => {
                const Icon = i === 0 ? FileText : ImageIcon
                return (
                  <div
                    key={p}
                    className="flex items-center gap-3 rounded-xl border border-dashed border-white/15 bg-ink-900/60 p-4 text-sm text-slate-500"
                  >
                    <Icon size={18} className="shrink-0" /> {p} (to be added)
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
