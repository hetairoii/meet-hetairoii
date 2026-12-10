import { CONTACT_INFO, type PortfolioCopy } from '../data/portfolio'

interface PrintableCVProps {
  copy: PortfolioCopy
}

export function PrintableCV({ copy }: PrintableCVProps) {
  return (
    <div className="hidden bg-white p-8 text-ink print:block">
      <header className="border-b border-ink pb-4">
        <h1 className="font-display text-3xl font-bold tracking-tight">MATIAS SILVEIRA</h1>
        <p className="mt-1 text-sm font-medium">{copy.hero.bio}</p>
        <p className="mt-2 font-mono text-xs text-steel">
          {CONTACT_INFO.email} · {CONTACT_INFO.phone} · {CONTACT_INFO.location} · github.com/hetairoii
        </p>
      </header>

      <section className="mt-5">
        <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
          {copy.experience.workHeading}
        </h2>
        <div className="mt-2 space-y-4">
          {copy.experience.items.map((item) => (
            <div key={item.company}>
              <div className="flex justify-between text-sm font-bold">
                <span>
                  {item.role} — {item.company} ({item.location})
                </span>
                <span className="font-mono text-xs font-normal">{item.period}</span>
              </div>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-xs leading-relaxed">
                {item.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-5">
        <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
          {copy.projects.heading}
        </h2>
        <div className="mt-2 space-y-3">
          {copy.projects.items.slice(0, 4).map((p) => (
            <div key={p.id}>
              <div className="flex justify-between text-sm font-bold">
                <span>
                  {p.name} — {p.role}
                </span>
                <span className="font-mono text-xs font-normal">{p.tech.join(', ')}</span>
              </div>
              <p className="mt-0.5 text-xs leading-relaxed">{p.summary}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-5 grid grid-cols-2 gap-6">
        <div>
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
            {copy.experience.educationHeading}
          </h2>
          <p className="mt-1 text-xs font-bold">{copy.experience.education.institution}</p>
          <p className="text-xs">{copy.experience.education.degree}</p>
          <p className="font-mono text-[11px] text-steel">{copy.experience.education.graduation}</p>
        </div>

        <div>
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
            {copy.experience.certificationsHeading}
          </h2>
          <ul className="mt-1 space-y-0.5 text-[11px]">
            {copy.experience.certifications.map((c) => (
              <li key={c.title}>
                {c.title} ({c.date})
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
