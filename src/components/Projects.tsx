import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, Layers } from 'lucide-react'
import { motion } from 'framer-motion'
import type { PortfolioCopy, ProjectCategory, ProjectItem } from '../data/portfolio'
import { EASE_EXPO_OUT, REVEAL_VIEWPORT } from '../lib/motion'

interface ProjectsProps {
  copy: PortfolioCopy['projects']
  onSelectProject: (project: ProjectItem) => void
}

export function Projects({ copy, onSelectProject }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all')
  const [activeIndex, setActiveIndex] = useState(0)
  const scrollerRef = useRef<HTMLDivElement | null>(null)

  const filteredProjects =
    activeCategory === 'all'
      ? copy.items
      : copy.items.filter((item) => item.category === activeCategory)

  const formatCounter = (index: number, total: number) =>
    `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`

  const handleSelectCategory = (category: ProjectCategory) => {
    setActiveCategory(category)
    setActiveIndex(0)
    if (scrollerRef.current) {
      scrollerRef.current.scrollTo({ left: 0, behavior: 'smooth' })
    }
  }

  const handleScroll = () => {
    const el = scrollerRef.current
    if (!el || filteredProjects.length === 0) return
    const firstCard = el.firstElementChild as HTMLElement | null
    if (!firstCard) return
    const step = firstCard.offsetWidth + 24
    const nextIdx = Math.min(
      filteredProjects.length - 1,
      Math.max(0, Math.round(el.scrollLeft / step)),
    )
    setActiveIndex(nextIdx)
  }

  const scrollToIndex = (targetIdx: number) => {
    const el = scrollerRef.current
    if (!el) return
    const clamped = Math.max(0, Math.min(filteredProjects.length - 1, targetIdx))
    const card = el.children[clamped] as HTMLElement | undefined
    if (card) {
      el.scrollTo({ left: card.offsetLeft, behavior: 'smooth' })
      setActiveIndex(clamped)
    }
  }

  return (
    <section
      id="proyectos"
      className="border-t border-border py-20 sm:py-24 lg:py-28 print:hidden"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.5, ease: EASE_EXPO_OUT }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-[60ch]">
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] text-ink">
              {copy.heading}
            </h2>
            <p className="mt-4 text-base text-steel">{copy.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 lg:justify-end">
            <span className="font-mono text-sm font-medium text-ink tabular-nums">
              {formatCounter(activeIndex, filteredProjects.length)}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label={copy.prevLabel}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex + 1)}
                disabled={activeIndex >= filteredProjects.length - 1}
                aria-label={copy.nextLabel}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={copy.heading}
          className="mt-8 flex flex-wrap gap-2 border-b border-border pb-4"
        >
          {copy.filters.map((filter) => {
            const isActive = activeCategory === filter.id
            return (
              <button
                key={filter.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => handleSelectCategory(filter.id)}
                className={`min-h-[44px] cursor-pointer rounded-full px-4 font-mono text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-ink text-surface'
                    : 'bg-transparent text-steel hover:bg-mist hover:text-ink'
                }`}
              >
                {filter.label}
              </button>
            )
          })}
        </div>

        {/* Horizontal Snap Carousel */}
        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
        >
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="flex w-[88vw] shrink-0 snap-start flex-col overflow-hidden rounded-[20px] border border-border bg-surface sm:w-[460px] lg:w-[510px]"
            >
              {/* Clean Media Frame — zero text overlays */}
              <div
                className="aspect-[16/10] w-full overflow-hidden border-b border-border"
                style={{ backgroundColor: project.imageBg ?? '#F4F4F5' }}
              >
                <img
                  src={project.image}
                  alt={project.name}
                  loading="lazy"
                  className={`h-full w-full ${
                    project.imageFit === 'contain' ? 'object-contain p-6' : 'object-cover object-top'
                  }`}
                />
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3 font-mono text-xs text-steel">
                  <span>{project.categoryLabel}</span>
                  <span
                    className={
                      project.yearOrStatus === 'En desarrollo' ||
                      project.yearOrStatus === 'In development'
                        ? 'font-medium text-terracotta'
                        : 'text-steel'
                    }
                  >
                    {project.yearOrStatus}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-2xl font-bold text-ink">
                  {project.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-steel sm:text-[15px]">
                  {project.summary}
                </p>

                {/* Flat Geist Mono Stack Spec (zero nested pill boxes) */}
                <p className="mt-5 font-mono text-xs leading-relaxed text-ink/80">
                  {project.tech.join(' · ')}
                </p>

                {/* Always-visible Action Row */}
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5 mt-6">
                  <div className="flex flex-wrap items-center gap-4">
                    {project.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-ink underline decoration-border transition-colors hover:text-terracotta hover:decoration-terracotta"
                      >
                        {link.kind === 'live' ? (
                          <ArrowUpRight className="h-4 w-4 text-terracotta" />
                        ) : (
                          <Code2 className="h-4 w-4 text-steel" />
                        )}
                        <span>{link.label}</span>
                      </a>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-border bg-canvas px-4 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-surface"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>{copy.detailsButton}</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
