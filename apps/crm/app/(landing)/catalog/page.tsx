import type { JSX } from 'react'
import CatalogHeader from './ui/CatalogHeader'
import CatalogTable from './ui/CatalogTable/CatalogTable'
import { CatalogColumns } from './ui/CatalogTable/CatalogColumns'
import { fetchAllCatalogs } from '@/lib/dal/catalogs'

export default async function CatalogPage(): Promise<JSX.Element> {
  const catalogs = await fetchAllCatalogs()
  return (
    <section className='flex flex-1 flex-col gap-16 overflow-hidden px-10 py-16'>
      <CatalogHeader />
      <CatalogTable columns={CatalogColumns} data={catalogs} pageSize={12} />
    </section>
  )
}
