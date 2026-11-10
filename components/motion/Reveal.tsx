'use client'

import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { easeOut } from './easings'

type RevealProps = {
  children: ReactNode
  className?: string
  /** Seconds. Keep sibling gaps between 0.03 and 0.08. */
  delay?: number
  /** Play on mount. Use for content already in the first viewport. */
  immediate?: boolean
}

export function Reveal({ children, className, delay = 0, immediate = false }: RevealProps) {
  const reduce = useReducedMotion()

  const hidden = reduce
    ? { opacity: 0 }
    : { opacity: 0, transform: 'translateY(8px)' }

  const shown = {
    opacity: 1,
    transform: reduce ? 'none' : 'translateY(0px)',
  }

  const transition = {
    duration: reduce ? 0.2 : immediate ? 0.5 : 0.55,
    delay: reduce ? 0 : delay,
    ease: easeOut,
  }

  if (immediate) {
    return (
      <motion.div className={className} initial={hidden} animate={shown} transition={transition}>
        {children}
      </motion.div>
    )
  }

  return (
    <motion.div
      className={className}
      initial={hidden}
      whileInView={shown}
      viewport={{ once: true, margin: '0px 0px -40px 0px' }}
      transition={transition}
    >
      {children}
    </motion.div>
  )
}
