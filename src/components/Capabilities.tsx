import { Cpu, Layers, ShieldCheck, Smartphone } from 'lucide-react'
import { motion } from 'framer-motion'
import type { CapabilityItem, PortfolioCopy } from '../data/portfolio'
import { EASE_EXPO_OUT, REVEAL_VIEWPORT } from '../lib/motion'

interface CapabilitiesProps {
  copy: PortfolioCopy['capabilities']
}

function CapabilityIcon({ icon }: { icon: CapabilityItem['icon'] }) {
  const cls = 'h-5 w-5 text-terracotta'
  switch (icon) {
    case 'layers':
      return <Layers className={cls} />
    case 'smartphone':
      return <Smartphone className={cls} />
    case 'cpu':
      return <Cpu className={cls} />
    case 'shield':
      return <ShieldCheck className={cls} />
  }
}

export function Capabilities({ copy }: CapabilitiesProps) {
  return (
    <section
      id="capacidades"
      className="border-t border-border bg-surface/50 py-20 sm:py-24 lg:py-28 print:hidden"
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

        {/* 2x2 Architectural Grid */}
        <div className="mt-12 grid grid-cols-1 border-y border-border md:grid-cols-2">
          {copy.items.map((item, idx) => (
            <div
              key={item.index}
              className={`flex flex-col justify-between p-7 sm:p-10 ${
                idx < 2 ? 'border-b border-border' : ''
              } ${idx % 2 === 1 ? 'md:border-l md:border-border' : ''}`}
            >
              <div className="flex items-center justify-between">
                <CapabilityIcon icon={item.icon} />
                <span className="font-mono text-xs text-steel tabular-nums">{item.index}</span>
              </div>

              <div className="mt-8">
                <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-[48ch] text-sm leading-relaxed text-steel sm:text-[15px]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Architectural Technical Specification Table */}
        <div className="mt-16">
          <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-steel">
            {copy.stackHeading}
          </h3>

          <dl className="mt-4 divide-y divide-border border-y border-border">
            {copy.stack.map((row) => (
              <div
                key={row.layer}
                className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <dt className="font-mono text-xs font-medium text-ink sm:col-span-3">
                  {row.layer}
                </dt>
                <dd className="font-mono text-xs leading-relaxed text-steel sm:col-span-9 sm:text-sm">
                  {row.items.join(' · ')}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
