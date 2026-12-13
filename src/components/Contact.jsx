import { useState } from 'react'
import { Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { profile } from '../data/content.js'

function SocialLink({ href, icon: Icon, label }) {
  const base = 'btn-ghost w-full justify-start'
  if (!href) {
    return (
      <span className={`${base} cursor-not-allowed opacity-50`} title="Add your URL in src/data/content.js">
        <Icon size={16} /> {label} (link coming soon)
      </span>
    )
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={base}>
      <Icon size={16} /> {label}
    </a>
  )
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [copied, setCopied] = useState(false)
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  // Opens the visitor's email app with the message pre-filled (no backend needed).
  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const field =
    'w-full rounded-lg border border-white/10 bg-ink-900 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-volt-cyan focus:outline-none focus:ring-1 focus:ring-volt-cyan'

  return (
    <Section id="contact" eyebrow="08 / Contact" title="Let's Build Something Meaningful." className="bg-ink-900/50">
      <div className="grid gap-10 lg:grid-cols-2">
        <Reveal>
          <p className="max-w-lg leading-relaxed text-slate-400">
            I am always interested in connecting with researchers, engineers, academic institutions and organizations working
            in digital hardware, FPGA development, VLSI, embedded systems and emerging technologies.
          </p>
          <div className="mt-8 max-w-sm space-y-3">
            <a href={`mailto:${profile.email}`} className="btn-primary w-full justify-start">
              <Mail size={16} /> {profile.email}
            </a>
            <button type="button" onClick={copyEmail} className="btn-ghost w-full justify-start">
              {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? 'Email copied' : 'Copy email address'}
            </button>
            <SocialLink href={profile.linkedin} icon={Linkedin} label="LinkedIn" />
            <SocialLink href={profile.github} icon={Github} label="GitHub" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={submit} className="card space-y-4">
            <div>
              <label htmlFor="name" className="mb-1 block text-sm text-slate-300">Name</label>
              <input id="name" required className={field} value={form.name} onChange={update('name')} placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="email" className="mb-1 block text-sm text-slate-300">Email</label>
              <input id="email" type="email" required className={field} value={form.email} onChange={update('email')} placeholder="you@example.com" />
            </div>
            <div>
              <label htmlFor="message" className="mb-1 block text-sm text-slate-300">Message</label>
              <textarea id="message" required rows={5} className={field} value={form.message} onChange={update('message')} placeholder="How can I help?" />
            </div>
            <button type="submit" className="btn-primary">
              <Send size={16} /> Send message
            </button>
            <p className="text-xs text-slate-500">This opens your email app with the message ready to send.</p>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
