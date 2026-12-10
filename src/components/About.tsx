import { motion } from 'framer-motion'
import type { PortfolioCopy } from '../data/portfolio'
import { EASE_EXPO_OUT, REVEAL_VIEWPORT } from '../lib/motion'

interface AboutProps {
  copy: PortfolioCopy['about']
}

export function About({ copy }: AboutProps) {
  return (
    <section
      id="sobre-mi"
      className="border-t border-border py-20 sm:py-24 lg:py-28 print:hidden"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.5, ease: EASE_EXPO_OUT }}
          className="max-w-[62ch]"
        >
          <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] text-ink">
            {copy.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-steel">{copy.subtitle}</p>
        </motion.div>

        <div className="mt-12 divide-y divide-border border-y border-border">
          {copy.items.map((story, idx) => (
            <div
              key={story.id}
              className="grid grid-cols-1 items-center gap-8 py-10 lg:grid-cols-12 lg:gap-12"
            >
              <div
                className={`lg:col-span-5 ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <p className="font-mono text-xs text-terracotta">{story.subtitle}</p>
                <h3 className="mt-2 font-display text-2xl font-bold text-ink">
                  {story.title}
                </h3>
                <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-steel sm:text-[15px]">
                  {story.description}
                </p>
              </div>

              <div
                className={`grid grid-cols-2 gap-4 lg:col-span-7 ${
                  idx % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                {story.photos.map((photo) => (
                  <div
                    key={photo.alt}
                    className="aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-mist"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
