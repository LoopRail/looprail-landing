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
    <motion.span
      className="block overflow-hidden pb-[0.12em] -mb-[0.12em]"
      initial="hidden"
      whileInView="shown"
      viewport={viewport}
    >
      <motion.span
        className="block"
        variants={{
          hidden: { transform: 'translateY(110%)' },
          shown: { transform: 'translateY(0%)' },
        }}
        transition={{ duration: 0.85, delay, ease: easeOut }}
      >
        {children}
      </motion.span>
    </motion.span>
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

const SpendAcrossBorders = () => {
  return (
    <section className="mx-auto w-full max-w-[1120px] px-5 pb-12 sm:px-8 lg:px-10">
      <div className="grid items-stretch gap-3 md:grid-cols-2 md:h-[460px]">
        <Rise delay={0.05} duration={0.7} className="relative min-h-[300px] w-full overflow-hidden rounded-[24px] md:min-h-0">
          <Image
            src="/across-border.png"
            alt="A man using Looprail on his phone while sitting outside"
            fill
            sizes="(min-width: 768px) 520px, 100vw"
            className="object-cover object-[center_30%] md:object-center"
          />
        </Rise>

        <div className="relative isolate flex h-full min-h-[300px] w-full flex-col overflow-hidden rounded-[24px] bg-[#5D26FF] md:min-h-0">
          <Image
            src="/overlay.png"
            alt=""
            fill
            sizes="(min-width: 768px) 520px, 100vw"
            className="pointer-events-none z-0 object-cover opacity-30 mix-blend-multiply"
          />
          <div className="relative z-10 flex h-full flex-col px-6 pt-8 pb-6 sm:px-8 sm:pt-10 lg:px-9 lg:pt-11 lg:pb-8">
            <h2 className="font-fustat text-[clamp(1.625rem,3.2vw,34px)] font-semibold leading-[1.3] tracking-[-0.06em] text-white lg:text-[34px]">
              <MaskLine delay={0.1}>Spend across borders</MaskLine>
            </h2>
            <Rise delay={0.18}>
              <p className="mt-3 font-fustat text-[clamp(1rem,1.6vw,18px)] font-normal leading-[1.35] tracking-[-0.03em] text-white lg:text-[18px] lg:leading-[26px]">
                Travel, shop and pay across borders with money already in your wallet. Whether you are moving around Africa or travelling beyond it.
              </p>
            </Rise>
            <Rise delay={0.26} duration={0.7} className="mt-4 md:mt-auto">
              <Image
                src="/stack.png"
                alt="Recent transfers in the Looprail wallet"
                width={1736}
                height={752}
                className="h-auto w-full"
              />
            </Rise>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SpendAcrossBorders
