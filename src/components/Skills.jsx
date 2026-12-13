import { Brain, CircuitBoard, Cpu, Layers, Waves, Wrench } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { skills } from '../data/content.js'

const icons = { cpu: Cpu, circuit: CircuitBoard, layers: Layers, wave: Waves, brain: Brain, wrench: Wrench }

export default function Skills() {
  return (
    <Section id="skills" eyebrow="02 / Skills" title="Technical skills" className="bg-ink-900/50">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => {
          const Icon = icons[group.icon]
          return (
            <Reveal key={group.title} delay={i * 0.06}>
              <div className="card group relative h-full overflow-hidden hover:-translate-y-1">
                <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-volt-cyan to-transparent opacity-0 transition group-hover:opacity-100" />
                <div className="flex items-center gap-3">
                  <span className="rounded-lg bg-volt/15 p-2 text-volt-cyan">
                    <Icon size={20} />
                  </span>
                  <h3 className="font-display text-lg text-white">{group.title}</h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((s) => (
                    <span key={s} className="tag">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
