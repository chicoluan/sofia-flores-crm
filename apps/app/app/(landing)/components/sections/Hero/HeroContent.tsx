'use client'

import type { JSX } from 'react'

export default function HeroContent(): JSX.Element {
  return (
    <div className='relative z-10 flex flex-col justify-center'>
      <h1 className='flex flex-col gap-1 font-semibold text-4xl text-[#FAF1E2] uppercase leading-tight tracking-tight md:text-5xl lg:text-[52px]'>
        <span>Flores</span>
        <span>Presentes</span>
        <span>Eventos</span>
      </h1>

      <p className='mt-4 max-w-70 text-[#E8E0D2] text-sm leading-relaxed'>
        Flores e presentes criados com cuidado, que celebram a vida, a natureza
        e todos os momentos significativos.
      </p>
    </div>
  )
}
