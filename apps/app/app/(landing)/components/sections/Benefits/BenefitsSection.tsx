import { Flower, Flower2, HeartHandshake, Truck } from '@sofiaflores/ui'
import type { JSX } from 'react'
import BenefitsItem from './BenefitsItem'

const benefits = [
  { icon: Truck, title: 'Entrega Rápida' },
  { icon: Flower2, title: 'Flores Naturais Frescas' },
  { icon: Flower, title: 'Floristas Profissionais' },
  { icon: HeartHandshake, title: 'Satisfação Garantida' },
]

export default function BenefitsSection(): JSX.Element {
  return (
    <section className='-mt-12 md:-mt-14 relative z-20 mx-auto w-[92%] max-w-350 rounded-xl bg-[#FAF1E2] px-5 py-6 shadow-sm md:px-8'>
      <div className='grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-4'>
        {benefits.map((benefit) => (
          <BenefitsItem
            key={benefit.title}
            icon={benefit.icon}
            title={benefit.title}
          />
        ))}
      </div>
    </section>
  )
}
