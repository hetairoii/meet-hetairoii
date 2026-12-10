import type { Transition } from 'framer-motion'

export const SPRING_DEFAULT: Transition = {
  type: 'spring',
  stiffness: 100,
  damping: 20,
}

export const EASE_EXPO_OUT = [0.16, 1, 0.3, 1] as const

export const REVEAL_VIEWPORT = {
  once: true,
  amount: 0.15,
} as const
