import Image from 'next/image'
import { Reveal } from '../motion/Reveal'

const partners = [
  { src: '/transak.png', alt: 'Transak' },
  { src: '/paycrest.png', alt: 'Paycrest' },
  { src: '/blockradar.png', alt: 'Blockradar' },
]

const Partners = () => {
  return (
    <section id="partnership" className="px-4 pb-4 pt-6 lg:px-0 lg:pt-8">
      <Reveal>
        <h2 className="text-center font-dm-sans text-[28px] font-bold text-[#C8C8C8]">Our partners</h2>
      </Reveal>
      <div className="mt-5 flex w-full items-center justify-center gap-2 lg:gap-6">
        {partners.map((partner, index) => (
          <Reveal key={partner.src} delay={0.05 + index * 0.05}>
            <Image src={partner.src} alt={partner.alt} width={130} height={100} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default Partners