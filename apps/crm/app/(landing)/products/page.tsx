import type { JSX } from 'react'
import ProductHeader from './ui/ProductHeader'

export default function ProductsPage(): JSX.Element {
  return (
    <section className='flex flex-1 flex-col gap-16 overflow-hidden px-10 py-16'>
      <ProductHeader />
    </section>
  )
}
