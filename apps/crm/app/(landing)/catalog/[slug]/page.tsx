import type { JSX } from 'react'
import EditCatalog from './ui/EditCatalog'
import { fetchCatalog } from '@/lib/dal/catalogs'
import { notFound } from 'next/navigation'

type CatalogPageProps = {
  params: Promise<{
    slug: string
  }>
}

export default async function CatalogPage({
  params,
}: CatalogPageProps): Promise<JSX.Element> {
  const { slug } = await params
  const catalog = await fetchCatalog(slug)

  if (!catalog) {
    notFound()
  }
  return (
    <section className='flex flex-1 flex-col gap-16 overflow-hidden'>
      <EditCatalog catalog={catalog} />
    </section>
  )
}
