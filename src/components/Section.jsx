import Reveal from './Reveal.jsx'

// One tab's page. Each tab shows exactly one of these.
export default function Section({ eyebrow, title, children }) {
  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:py-14">
      <Reveal>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="section-title mt-2">{title}</h2>
      </Reveal>
      <div className="mt-10">{children}</div>
    </div>
  )
}
