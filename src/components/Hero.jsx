import { motion } from 'framer-motion'
import { ArrowRight, Download, FlaskConical, Mail } from 'lucide-react'
import { profile } from '../data/content.js'

// Framed portrait with PCB-style registration corners and two small status chips.
function Corner({ className }) {
  return <span aria-hidden="true" className={`absolute h-5 w-5 border-volt-cyan ${className}`} />
}

function Portrait() {
  return (
    <div className="relative mx-auto w-full max-w-[15rem] sm:max-w-sm">
      <div aria-hidden="true" className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-volt/25 to-volt-cyan/10 blur-2xl" />
      <div aria-hidden="true" className="absolute -inset-3 rounded-[2rem] border border-volt-cyan/20" />
      <Corner className="-left-3 -top-3 rounded-tl-xl border-l-2 border-t-2" />
      <Corner className="-right-3 -top-3 rounded-tr-xl border-r-2 border-t-2" />
      <Corner className="-bottom-3 -left-3 rounded-bl-xl border-b-2 border-l-2" />
      <Corner className="-bottom-3 -right-3 rounded-br-xl border-b-2 border-r-2" />

      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-ink-800">
        {/* Replace public/assets/profile.jpg to change the photo */}
        <img src={profile.photo} alt="Portrait of Vedanti Lambkane" className="absolute inset-0 h-full w-full object-cover object-top" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className="font-display text-lg font-semibold text-white">{profile.fullName}</p>
          <p className="mt-0.5 font-mono text-xs text-volt-cyan">E&amp;TC · MIT Academy of Engineering · 2027</p>
        </div>
      </div>

      <div className="absolute -left-3 top-8 hidden items-center sm:flex gap-2 rounded-full border border-volt-cyan/40 bg-ink-900/95 px-3 py-1.5 text-xs text-slate-100 shadow-lg backdrop-blur sm:-left-6">
        <FlaskConical size={13} className="text-volt-cyan" /> PCEMS 2026 · Presented
      </div>
      <div className="absolute -right-3 top-24 hidden rounded-full sm:block border border-volt-cyan/40 bg-ink-900/95 px-3 py-1.5 font-mono text-xs text-volt-cyan shadow-lg backdrop-blur sm:-right-6">
        CGPA 8.46
      </div>
    </div>
  )
}

const chips = [
  ['FPGA', 'Verilog · Vivado', '#projects'],
  ['Embedded', 'STM32 · Edge AI', '#projects'],
  ['Signals', 'MATLAB · EEG · DSP', '#research'],
]

export default function Hero() {
  return (
    <div className="relative overflow-hidden px-5 pb-10 pt-12 sm:pt-16">
      <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-volt/15 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-volt-cyan/10 blur-[110px]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="eyebrow">B.Tech E&amp;TC · MIT Academy of Engineering · 2027</p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl">
            Hello, I&apos;m{' '}
            <span className="bg-gradient-to-r from-volt to-volt-cyan bg-clip-text text-transparent">{profile.name}.</span>
          </h1>
          <p className="mt-4 font-display text-xl text-slate-200 sm:text-2xl">{profile.headline}</p>
          <p className="mt-2 font-mono text-sm text-volt-cyan">{profile.tagline}</p>
          <p className="mt-6 max-w-xl leading-relaxed text-slate-400">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              Explore My Projects <ArrowRight size={16} />
            </a>
            <a href={profile.resume} download="Vedanti_Lambkane_Resume.pdf" className="btn-ghost">
              <Download size={16} /> Download Resume
            </a>
            <a href="#contact" className="btn-ghost">
              <Mail size={16} /> Let&apos;s Connect
            </a>
          </div>
          <div className="mt-10 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
            {chips.map(([k, v, href]) => (
              <a
                key={k}
                href={href}
                className="group rounded-xl border border-white/10 bg-ink-800/60 px-4 py-3 transition hover:-translate-y-0.5 hover:border-volt-cyan/50"
              >
                <p className="flex items-center justify-between font-display text-white">
                  {k}
                  <ArrowRight size={14} className="text-volt-cyan opacity-0 transition group-hover:opacity-100" />
                </p>
                <p className="mt-0.5 font-mono text-xs text-slate-400">{v}</p>
              </a>
            ))}
          </div>
        </div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="order-first px-3 lg:order-last">
          <Portrait />
        </motion.div>
      </div>
    </div>
  )
}
