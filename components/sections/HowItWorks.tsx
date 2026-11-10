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

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="mx-auto w-full max-w-[1120px] px-5 py-12 sm:px-8 lg:px-10">
      <h2 className="font-fustat text-[clamp(1.75rem,3.2vw,40px)] font-bold leading-[1.25] tracking-[-0.06em] lg:text-[40px] lg:leading-[50px]">
        <MaskLine>What can you do with <span className="text-[#5D26FF]">Looprail</span>?</MaskLine>
      </h2>

      <div className="mt-6 grid items-stretch gap-4 md:grid-cols-2">
        <Rise delay={0.07} className="min-w-0 h-full">
          <div className="flex h-full flex-col rounded-2xl bg-[#F7F7F7] px-6 pt-8 pb-0 sm:px-8 sm:pt-10 lg:px-10 lg:pt-12">
            <h3 className="font-fustat text-[clamp(1.625rem,3.2vw,34px)] font-bold leading-[1.083] tracking-[-0.06em] lg:text-[34px] lg:leading-[38px]">
              <MaskLine delay={0.12}>Send money across</MaskLine>
              <MaskLine delay={0.19}>Borders</MaskLine>
            </h3>
            <Rise delay={0.26}>
              <p className="mt-3 font-fustat text-[clamp(1rem,1.6vw,18px)] font-normal leading-[1.35] tracking-[-0.03em] lg:text-[18px] lg:leading-[26px]">
                Send money to family and friends back home across African countries. Move money easily with no hidden charges and competitive exchange rates.
              </p>
            </Rise>
            <Rise delay={0.32} duration={0.6} className="mt-auto">
              <Image
                src="/send.png"
                alt="send money internationally with looprail"
                width={400}
                height={100}
                className="mx-auto w-[88%] max-w-[320px] pt-5 lg:pt-6"
              />
            </Rise>
          </div>
        </Rise>

        <Rise
          delay={0.1}
          duration={0.7}
          className="relative aspect-[4/3] max-h-[420px] overflow-hidden rounded-2xl md:aspect-auto md:max-h-none md:h-full md:min-h-full"
        >
          <Image
            src="/do-with-looprail.png"
            alt="A woman using Looprail on her phone"
            fill
            sizes="(min-width: 768px) 520px, 100vw"
            className="origin-center scale-[1.012] object-cover object-[center_20%]"
          />
        </Rise>
      </div>
    </section>
  )
}

export default HowItWorks
