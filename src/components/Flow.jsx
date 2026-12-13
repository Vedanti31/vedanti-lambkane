import { ChevronRight } from 'lucide-react'

// A left-to-right block diagram. Steps wrap onto new lines on narrow screens.
export default function Flow({ steps, note }) {
  return (
    <div>
      <ol className="flex flex-wrap items-stretch gap-y-2">
        {steps.map(([name, sub], i) => (
          <li key={name} className="flex items-center">
            <div className="rounded-lg border border-volt-cyan/30 bg-ink-800 px-3 py-2">
              <p className="text-sm font-medium text-white">{name}</p>
              <p className="font-mono text-[11px] text-slate-400">{sub}</p>
            </div>
            {i < steps.length - 1 && <ChevronRight size={16} className="mx-1 shrink-0 text-volt-cyan/70" aria-hidden="true" />}
          </li>
        ))}
      </ol>
      {note && <p className="mt-2 text-xs text-slate-500">{note}</p>}
    </div>
  )
}
