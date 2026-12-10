import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Copy, QrCode, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { QRCodeSVG } from 'qrcode.react'
import { CONTACT_INFO, type PortfolioCopy } from '../data/portfolio'
import { SPRING_DEFAULT } from '../lib/motion'

interface ContactFooterProps {
  copy: PortfolioCopy['contact']
  navLinks: PortfolioCopy['nav']['links']
}

export function ContactFooter({ copy, navLinks }: ContactFooterProps) {
  const [copied, setCopied] = useState(false)
  const [qrOpen, setQrOpen] = useState(false)

  useEffect(() => {
    if (!qrOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQrOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [qrOpen])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = `mailto:${CONTACT_INFO.email}`
    }
  }

  const socialLinks = [
    { label: 'WhatsApp', href: CONTACT_INFO.whatsapp },
    { label: 'Telegram', href: CONTACT_INFO.telegram },
    { label: 'GitHub', href: CONTACT_INFO.github },
    { label: 'LinkedIn', href: CONTACT_INFO.linkedin },
  ]

  return (
    <footer id="contacto" className="relative z-10 bg-ink/95 text-canvas print:hidden">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="max-w-[68ch]">
          <h2 className="font-display text-[clamp(2.25rem,4.5vw,4rem)] font-extrabold leading-[1.05] text-canvas">
            {copy.heading}
          </h2>
          <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-canvas/70 sm:text-lg">
            {copy.subtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-surface transition-all duration-150 hover:bg-surface hover:text-ink active:-translate-y-px"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span>
                {copied ? copy.copiedLabel : `${copy.copyEmailLabel} (${CONTACT_INFO.email})`}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-canvas/20 bg-transparent px-5 py-3 text-sm font-medium text-canvas transition-colors hover:border-canvas/60 hover:bg-canvas/10"
            >
              <QrCode className="h-4 w-4" />
              <span>{copy.qrButtonLabel}</span>
            </button>
          </div>
        </div>

        {/* Direct Channels */}
        <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-canvas/15 pt-8">
          {socialLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-canvas/85 transition-colors hover:text-terracotta"
            >
              <span>{item.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
            </a>
          ))}
        </div>

        {/* Bottom Copyright & Anchor Links */}
        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-canvas/10 pt-8 text-xs text-canvas/55 sm:flex-row sm:items-center">
          <p className="font-mono">{copy.copyright}</p>
          <div className="flex flex-wrap gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-canvas"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* LinkedIn QR Modal */}
      <AnimatePresence>
        {qrOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-5"
            role="dialog"
            aria-modal="true"
            aria-labelledby="qr-modal-title"
          >
            <motion.button
              type="button"
              aria-label="Cerrar modal QR"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQrOpen(false)}
              className="fixed inset-0 cursor-default bg-ink/70 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={SPRING_DEFAULT}
              className="relative z-10 w-full max-w-sm rounded-[24px] border border-border bg-surface p-7 text-ink"
            >
              <div className="flex items-center justify-between">
                <h3 id="qr-modal-title" className="font-display text-xl font-bold">
                  {copy.qrModalTitle}
                </h3>
                <button
                  type="button"
                  onClick={() => setQrOpen(false)}
                  aria-label="Close"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border text-ink transition-colors hover:bg-mist"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 flex justify-center rounded-2xl border border-border bg-canvas p-6">
                <QRCodeSVG value={CONTACT_INFO.linkedin} size={184} fgColor="#18181B" bgColor="#F9FAFB" />
              </div>

              <p className="mt-4 text-center font-mono text-xs text-steel">{copy.qrCaption}</p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  )
}
