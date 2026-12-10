import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Locale, PortfolioCopy } from '../data/portfolio'
import { SPRING_DEFAULT } from '../lib/motion'

interface NavbarProps {
  copy: PortfolioCopy['nav']
  locale: Locale
  onToggleLocale: () => void
}

export function Navbar({ copy, locale, onToggleLocale }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-canvas/90 backdrop-blur-md print:hidden">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-3.5 sm:px-8 lg:px-12">
        <a
          href="#inicio"
          className="font-display text-xl font-extrabold tracking-tight text-ink transition-colors hover:text-terracotta"
        >
          {copy.brand}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {copy.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-steel transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={locale === 'es' ? 'Switch language to English' : 'Cambiar idioma a Español'}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-border bg-surface px-3.5 font-mono text-xs font-medium tracking-wider text-ink transition-transform duration-150 hover:border-ink active:-translate-y-px"
          >
            <span className={locale === 'es' ? 'text-terracotta' : 'text-steel'}>ES</span>
            <span className="mx-1.5 text-border">/</span>
            <span className={locale === 'en' ? 'text-terracotta' : 'text-steel'}>EN</span>
          </button>

          <a
            href="#contacto"
            className="hidden min-h-[44px] items-center rounded-full bg-ink px-5 text-sm font-medium text-canvas transition-all duration-150 hover:bg-terracotta active:-translate-y-px sm:inline-flex"
          >
            {copy.cta}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-ink md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={SPRING_DEFAULT}
            className="border-t border-border bg-surface px-5 py-5 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {copy.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center text-base font-medium text-ink transition-colors hover:text-terracotta"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contacto"
                onClick={() => setMenuOpen(false)}
                className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-full bg-terracotta px-5 text-sm font-medium text-surface"
              >
                {copy.cta}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
