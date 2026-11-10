'use client'

import { motion, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import type { ReactNode } from 'react'
import { easeOut } from '../motion/easings'

const viewport = { once: true, margin: '0px 0px -40px 0px' } as const

function MaskLine({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduce = useReducedMotion()

  if (reduce) {
    return (
      <motion.span
        className="block"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={viewport}
        transition={{ duration: 0.2, ease: easeOut }}
      >
        {children}
      </motion.span>
    )
  }

  return (
    <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
      <motion.span
        className="block"
        initial={{ transform: 'translateY(110%)' }}
        whileInView={{ transform: 'translateY(0%)' }}
        viewport={viewport}
        transition={{ duration: 0.85, delay, ease: easeOut }}
      >
        {children}
      </motion.span>
    </span>
  )
}

function Rise({
  children,
  className,
  delay = 0,
  duration = 0.55,
}: {
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
}) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, transform: 'translateY(12px)' }}
      whileInView={{ opacity: 1, transform: reduce ? 'none' : 'translateY(0px)' }}
      viewport={viewport}
      transition={{ duration: reduce ? 0.2 : duration, delay: reduce ? 0 : delay, ease: easeOut }}
    >
      {children}
    </motion.div>
  )
}

const ReceiveAbroad = () => {
  return (
    <section className="mx-auto w-full max-w-[1120px] px-5 pb-12 sm:px-8 lg:px-10">
      <div className="overflow-hidden rounded-[24px] bg-[#F7F7F7] px-6 pb-2 pt-8 sm:px-8 sm:pt-9">
        <h2 className="font-fustat text-[clamp(1.625rem,3.2vw,34px)] font-bold leading-[1.083] tracking-[-0.06em] text-[#101010] lg:text-[34px] lg:leading-[38px]">
          <MaskLine>Receive Money from Abroad</MaskLine>
        </h2>
        <Rise delay={0.1}>
          <p className="mt-3 max-w-[520px] font-fustat text-[clamp(1rem,1.6vw,18px)] font-normal leading-[1.35] tracking-[-0.03em] text-[#7C7C7C] lg:text-[18px] lg:leading-[26px]">
            Create USD, GBP and EUR virtual accounts and get paid from clients, family, employers or freelance platforms abroad, straight into your Looprail wallet.
          </p>
        </Rise>
        <Rise
          delay={0.18}
          duration={0.7}
          className="mx-auto mt-6 w-[calc(100%-0.5rem)] max-w-[420px] sm:w-[68%] lg:mt-8 lg:w-[48%] lg:max-w-[480px]"
        >
          <Image
            src="/receive-accounts.png"
            alt="USD, GBP, and EUR accounts in Looprail, each marked active"
            width={686}
            height={480}
            className="h-auto w-full"
          />
        </Rise>
      </div>
    </section>
  )
}

export default ReceiveAbroad
