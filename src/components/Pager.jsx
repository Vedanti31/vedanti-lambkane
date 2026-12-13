import { ArrowLeft, ArrowRight } from 'lucide-react'
import { nav } from '../data/content.js'

export default function Pager({ active }) {
  const i = nav.findIndex(([, id]) => id === active)
  const prev = nav[i - 1]
  const next = nav[i + 1]
  return (
    <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 pb-12 pt-4">
      {prev ? (
        <a href={`#${prev[1]}`} className="btn-ghost">
          <ArrowLeft size={16} /> {prev[0]}
        </a>
      ) : (
        <span />
      )}
      {next && (
        <a href={`#${next[1]}`} className="btn-primary">
          Next: {next[0]} <ArrowRight size={16} />
        </a>
      )}
    </div>
  )
}
