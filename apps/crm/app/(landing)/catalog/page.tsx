import type { JSX } from 'react'
import CatalogHeader from './ui/CatalogHeader'
import CatalogTable from './ui/CatalogTable/CatalogTable'
import { CatalogColumns } from './ui/CatalogTable/CatalogColumns'

export default function CatalogPage(): JSX.Element {
  return (
    <section className='flex flex-1 flex-col gap-16 overflow-hidden px-10 py-16'>
      <CatalogHeader />
      <CatalogTable columns={CatalogColumns} data={[]} pageSize={12} />
    </section>
  )
}
