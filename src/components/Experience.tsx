import { Printer } from 'lucide-react'
import { motion } from 'framer-motion'
import type { PortfolioCopy } from '../data/portfolio'
import { EASE_EXPO_OUT, REVEAL_VIEWPORT } from '../lib/motion'

interface ExperienceProps {
  copy: PortfolioCopy['experience']
}

export function Experience({ copy }: ExperienceProps) {
  return (
    <section
      id="experiencia"
      className="border-t border-border py-20 sm:py-24 lg:py-28 print:hidden"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Summary */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.5, ease: EASE_EXPO_OUT }}
            className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start"
          >
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] text-ink">
              {copy.heading}
            </h2>
            <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-steel">
              {copy.summary}
            </p>
            <button
              type="button"
              onClick={() => window.print()}
              className="mt-8 inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-full bg-ink px-6 text-sm font-medium text-surface transition-all duration-150 hover:bg-terracotta active:-translate-y-px"
            >
              <Printer className="h-4 w-4" />
              <span>{copy.downloadCv}</span>
            </button>
          </motion.div>

          {/* Right Chronological Column */}
          <div className="lg:col-span-8">
            {/* Work History */}
            <div>
              <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-steel">
                {copy.workHeading}
              </h3>

              <div className="mt-4 divide-y divide-border border-y border-border">
                {copy.items.map((item) => (
                  <article key={`${item.company}-${item.period}`} className="py-8">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                      <div>
                        <h4 className="font-display text-xl font-bold text-ink sm:text-2xl">
                          {item.company}
                        </h4>
                        <p className="mt-1 text-sm font-medium text-ink/85">
                          {item.role} · <span className="text-steel">{item.location}</span>
                        </p>
                      </div>
                      <span className="font-mono text-xs text-terracotta tabular-nums">
                        {item.period}
                      </span>
                    </div>

                    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-steel sm:text-[15px]">
                      {item.highlights.map((bullet) => (
                        <li key={bullet} className="flex gap-3">
                          <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-ink/40" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="mt-14">
              <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-steel">
                {copy.educationHeading}
              </h3>

              <div className="mt-4 border-y border-border py-7">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                  <div>
                    <h4 className="font-display text-xl font-bold text-ink">
                      {copy.education.institution}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-ink/85">
                      {copy.education.degree}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-terracotta tabular-nums">
                    {copy.education.graduation}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-steel">
                  <span className="font-medium text-ink">{copy.education.courseworkLabel}: </span>
                  {copy.education.coursework}
                </p>
              </div>
            </div>

            {/* Certifications */}
            <div className="mt-14">
              <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-steel">
                {copy.certificationsHeading}
              </h3>

              <div className="mt-4 grid grid-cols-1 border-t border-border sm:grid-cols-2">
                {copy.certifications.map((cert, idx) => (
                  <div
                    key={cert.title}
                    className={`flex items-baseline justify-between gap-4 border-b border-border py-3.5 ${
                      idx % 2 === 0 ? 'sm:pr-6' : 'sm:border-l sm:pl-6'
                    }`}
                  >
                    <span className="text-sm font-medium text-ink">{cert.title}</span>
                    <span className="shrink-0 font-mono text-xs text-steel tabular-nums">
                      {cert.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
