'use client'

import { motion, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import { easeOut } from './motion/easings'

function NavRise({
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

const links = [
  { href: '#features', label: 'Features' },
  { href: '#usecases', label: 'Use Cases' },
  { href: '#partnership', label: 'Partnerships' },
  { href: '#community', label: 'Community' },
]

const Header = ({ overlay = false }: { overlay?: boolean }) => {
  const pathname = usePathname()

  if (!overlay && pathname === '/') return null

  if (overlay) {
    return (
      <header className="grid grid-cols-[auto_1fr_auto] items-center gap-4 lg:grid-cols-3">
        <NavRise delay={0} className="justify-self-start">
          <Link href="/">
            <Image
              src="/logo-white.svg"
              alt="Looprail"
              width={132}
              height={29}
              unoptimized
              className="h-[22px] w-auto sm:h-[29px]"
            />
          </Link>
        </NavRise>

        <nav className="hidden items-center justify-center gap-8 lg:flex" aria-label="Primary">
          {links.map((link, index) => (
            <NavRise key={link.href} delay={0.07 + index * 0.05}>
              <Link
                href={link.href}
                className="text-[15px] font-medium text-white/95 transition-colors duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:text-white"
              >
                {link.label}
              </Link>
            </NavRise>
          ))}
        </nav>

        <NavRise delay={0.14} className="justify-self-end">
          <Link
            href="#join-waitlist"
            className="inline-flex h-10 items-center rounded-full bg-white px-4 text-sm font-medium text-neutral-950 transition-transform duration-[160ms] ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-white/90 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-11 sm:px-5 sm:text-[15px]"
          >
            Join Waitlist
          </Link>
        </NavRise>
      </header>
    )
  }

  return (
    <header className="container mx-auto flex items-center justify-between p-4 py-4 font-fustat lg:py-8">
      <Link href="/">
        <Image src="/logo.png" alt="Looprail" width={130} height={36} className="h-8 w-auto" />
      </Link>
      <nav className="hidden items-center gap-6 text-md lg:flex lg:text-lg" aria-label="Primary">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="transition-colors duration-150 ease-out hover:text-[#5D26FF]">
            {link.label}
          </Link>
        ))}
      </nav>
      <Link
        href="#join-waitlist"
        className="rounded-xl bg-[#5D26FF] p-1.5 text-sm text-white transition-colors duration-150 ease-out hover:bg-[#4a1ce0] active:scale-[0.97] lg:p-3 lg:text-md"
      >
        Join Waitlist
      </Link>
    </header>
  )
}

export default Header
