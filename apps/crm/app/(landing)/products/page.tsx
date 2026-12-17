import type { JSX } from 'react'
import ProductHeader from './ui/ProductHeader'
import ProductTable from './ui/ProductTable/ProductTable'
import { ProductColumns } from './ui/ProductTable/ProductColumns'
import { fetchAllProducts } from '@/lib/dal/products'
import type { getProducts } from '@sofiaflores/db/queries/products/getProducts'

export type ProductWithRelations = Awaited<
  ReturnType<typeof getProducts>
>[number]

export default async function ProductsPage(): Promise<JSX.Element> {
  const products: ProductWithRelations[] = await fetchAllProducts()
  return (
    <section className='flex flex-1 flex-col gap-16 overflow-hidden px-10 py-16'>
      <ProductHeader />
      <ProductTable columns={ProductColumns} data={products} pageSize={12} />
    </section>
  )
}
