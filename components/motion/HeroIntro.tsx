'use client'

import { motion, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { easeOut } from './easings'

const lineEase = { duration: 0.85, ease: easeOut }

function Line({ children, delay }: { children: ReactNode; delay: number }) {
  const reduce = useReducedMotion()

  if (reduce) {
    return (
      <motion.span
        className="block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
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
        animate={{ transform: 'translateY(0%)' }}
        transition={{ ...lineEase, delay }}
      >
        {children}
      </motion.span>
    </span>
  )
}

function Rise({
  children,
  className,
  delay,
}: {
  children: ReactNode
  className?: string
  delay: number
}) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, transform: 'translateY(8px)' }}
      animate={{ opacity: 1, transform: reduce ? 'none' : 'translateY(0px)' }}
      transition={{ duration: reduce ? 0.2 : 0.55, delay: reduce ? 0 : delay, ease: easeOut }}
    >
      {children}
    </motion.div>
  )
}

const buttonClass =
  'inline-flex h-12 items-center rounded-full px-6 text-[15px] font-medium text-white transition-transform duration-[160ms] ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'

export function HeroIntro() {
  return (
    <div className="mt-10 flex w-full max-w-[760px] flex-col lg:mt-16 lg:flex-1 lg:justify-center lg:pb-20">
      <Rise delay={0}>
        <Image
          src="/foreign-accounts-badge.svg"
          alt="We just Launched Foreign Accounts!"
          width={317}
          height={29}
          unoptimized
          className="h-auto w-[317px] max-w-full"
        />
      </Rise>

      <h1 className="mt-5 font-fustat text-[clamp(2rem,7.6vw,75px)] font-extrabold leading-[1.027] tracking-[-0.055em] lg:text-[75px] lg:leading-[77px]">
        <Line delay={0.07}>One Wallet for Money</Line>
        <Line delay={0.14}>Across Borders</Line>
      </h1>

      <Rise delay={0.21}>
        <p className="mt-5 max-w-[36rem] font-instrument text-[18px] font-medium leading-[22px] tracking-[-0.01em] text-white lg:text-[23px] lg:leading-[28px]">
          Send, receive, spend and convert money across Africa and beyond, with clear fees and competitive rates.
        </p>
      </Rise>

      <Rise delay={0.28} className="mt-8">
        <div className="flex flex-wrap items-center gap-3">
          <Link href="#join-waitlist" className={`${buttonClass} bg-[#5D26FF] hover:bg-[#4a1ce0]`}>
            Download the App
          </Link>
          <Link
            href="#how-it-works"
            className={`${buttonClass} border border-white/85 bg-white/10 backdrop-blur-sm hover:bg-white/20`}
          >
            Learn more
          </Link>
        </div>
      </Rise>
    </div>
  )
}
