import Image from 'next/image'
import Header from '../Header'
import { HeroIntro } from '../motion/HeroIntro'

const Hero = () => {
  return (
    <section className="relative isolate min-h-[100svh] w-full overflow-hidden bg-[#12324d] text-white">
      <Image
        src="/hero.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[78%_42%] sm:object-[72%_center]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/10 lg:bg-gradient-to-r lg:from-black/40 lg:via-black/15 lg:to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1440px] flex-col px-5 pb-16 pt-5 sm:px-8 lg:px-14 lg:pb-20 lg:pt-7">
        <Header overlay />
        <HeroIntro />
      </div>
    </section>
  )
}

export default Hero
