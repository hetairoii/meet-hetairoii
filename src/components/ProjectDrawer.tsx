import { useEffect } from 'react'
import { ArrowUpRight, Code2, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import type { PortfolioCopy, ProjectItem } from '../data/portfolio'
import { SPRING_DEFAULT } from '../lib/motion'

interface ProjectDrawerProps {
  project: ProjectItem | null
  copy: PortfolioCopy['projects']
  onClose: () => void
}

export function ProjectDrawer({ project, copy, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end print:hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          <motion.button
            type="button"
            aria-label={copy.drawerClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 cursor-default bg-ink/30 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={SPRING_DEFAULT}
            className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-border bg-surface p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
              <div>
                <p className="font-mono text-xs text-terracotta">
                  {project.categoryLabel} · {project.yearOrStatus}
                </p>
                <h3
                  id="drawer-project-title"
                  className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl"
                >
                  {project.name}
                </h3>
                <p className="mt-1.5 font-mono text-xs text-steel">{project.role}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={copy.drawerClose}
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-canvas text-ink transition-colors hover:border-ink hover:bg-ink hover:text-surface"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              className="mt-6 aspect-[16/10] w-full shrink-0 overflow-hidden rounded-2xl border border-border"
              style={{ backgroundColor: project.imageBg ?? '#F4F4F5' }}
            >
              <img
                src={project.image}
                alt={project.name}
                className={`h-full w-full ${
                  project.imageFit === 'contain' ? 'object-contain p-5' : 'object-cover object-top'
                }`}
              />
            </div>

            {project.metrics && (
              <div className="mt-5 rounded-xl border border-border bg-canvas px-4 py-3 font-mono text-xs font-medium text-ink">
                {project.metrics}
              </div>
            )}

            <p className="mt-5 text-sm leading-relaxed text-steel sm:text-base">
              {project.summary}
            </p>

            {/* Architecture Breakdown */}
            <div className="mt-7 border-t border-border pt-6">
              <h4 className="font-mono text-xs font-medium uppercase tracking-wider text-steel">
                {copy.drawerArchLabel}
              </h4>
              <dl className="mt-4 divide-y divide-border border-y border-border">
                {project.architecture.map((row) => (
                  <div key={row.layer} className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3 sm:gap-4">
                    <dt className="font-mono text-xs font-medium text-ink">{row.layer}</dt>
                    <dd className="text-sm text-steel sm:col-span-2">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Highlights */}
            <div className="mt-7">
              <h4 className="font-mono text-xs font-medium uppercase tracking-wider text-steel">
                {copy.drawerHighlightsLabel}
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink">
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stack */}
            <div className="mt-7">
              <h4 className="font-mono text-xs font-medium uppercase tracking-wider text-steel">
                {copy.drawerStackLabel}
              </h4>
              <p className="mt-2 font-mono text-xs leading-relaxed text-ink">
                {project.tech.join(' · ')}
              </p>
            </div>

            {/* Footer Links */}
            {project.links.length > 0 && (
              <div className="mt-auto flex flex-wrap gap-3 border-t border-border pt-6 mt-8">
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-sm font-medium transition-colors ${
                      link.kind === 'live'
                        ? 'bg-terracotta text-surface hover:bg-ink'
                        : 'border border-border bg-canvas text-ink hover:border-ink'
                    }`}
                  >
                    {link.kind === 'live' ? (
                      <ArrowUpRight className="h-4 w-4" />
                    ) : (
                      <Code2 className="h-4 w-4" />
                    )}
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
