import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { PROFILE_MEDIA, type PortfolioCopy } from '../data/portfolio'
import { EASE_EXPO_OUT } from '../lib/motion'

interface HeroProps {
  copy: PortfolioCopy['hero']
}

export function Hero({ copy }: HeroProps) {
  return (
    <section
      id="inicio"
      className="mx-auto flex min-h-[calc(100dvh-73px)] max-w-[1400px] items-center px-5 py-12 sm:px-8 lg:px-12 lg:py-16 print:hidden"
    >
      <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left Column (60% / 7 cols): Asymmetric Editorial Typographic Lead */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_EXPO_OUT }}
          className="lg:col-span-7"
        >
          <h1 className="font-display text-[clamp(2.65rem,5.4vw,4.85rem)] font-extrabold leading-[1.03] tracking-[-0.035em] text-ink">
            {copy.headline}
          </h1>

          <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-steel sm:text-lg">
            {copy.bio}
          </p>

          <div className="mt-9">
            <a
              href="#contacto"
              className="inline-flex min-h-[48px] items-center gap-3 rounded-full bg-terracotta px-7 py-3 text-sm font-semibold text-surface transition-all duration-150 hover:bg-ink active:-translate-y-px"
            >
              <span>{copy.primaryCta}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Right Column (40% / 5 cols): Clean Uncropped Portrait + Mono Metadata */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE_EXPO_OUT }}
          className="lg:col-span-5"
        >
          <div className="overflow-hidden rounded-[24px] border border-border bg-surface">
            <div className="aspect-[4/4.6] w-full overflow-hidden bg-mist">
              <img
                src={PROFILE_MEDIA.portrait}
                alt={copy.portraitAlt}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="border-t border-border bg-surface px-5 py-3.5 font-mono text-xs tracking-wide text-steel">
              {copy.metadata}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
