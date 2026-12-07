import type { JSX } from 'react'
import HeroContent from './HeroContent'
import Image from 'next/image'

export default function HeroSection(): JSX.Element {
  return (
    <section
      id='flores'
      className='relative flex min-h-150 items-center overflow-hidden bg-[#414A43] pt-20 md:min-h-170'
    >
      <div className='pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_55%,rgba(160,175,151,0.35),transparent_48%)]' />
      <div className='relative mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center px-6 pb-24 md:grid-cols-2 md:px-12 lg:px-20'>
        <HeroContent />

        <div className='relative mx-auto mt-8 h-90 w-full max-w-130 md:mt-0 md:h-130'>
          <Image
            src='/assets/hero-bouquet.png'
            alt='Arranjo de rosas vermelhas Sofia Flores'
            fill
            priority
            sizes='(max-width: 768px) 100vw, 50vw'
            className='object-contain'
          />
        </div>
      </div>
    </section>
  )
}
