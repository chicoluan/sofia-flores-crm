import type { LucideIcon } from '@sofiaflores/ui'
import type { JSX } from 'react'

type BenefitItemProps = {
  icon: LucideIcon
  title: string
}

export default function BenefitsItem({
  icon: Icon,
  title,
}: BenefitItemProps): JSX.Element {
  return (
    <div className='flex min-w-0 items-center justify-center gap-3'>
      <Icon size={38} strokeWidth={1.4} className='shrink-0 text-[#414A43]' />

      <span className='text-[#414A43] text-xs md:text-sm'>{title}</span>
    </div>
  )
}
