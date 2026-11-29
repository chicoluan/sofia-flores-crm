import type { JSX } from 'react'
import EditClient from './ui/EditClient'
import { fetchClient } from '@/lib/dal/clients'
import { notFound } from 'next/navigation'

type ClientPageProps = {
  params: Promise<{
    clientId: string
  }>
}

export default async function ClientPage({
  params,
}: ClientPageProps): Promise<JSX.Element> {
  const { clientId } = await params
  const client = await fetchClient(clientId)

  if (!client) {
    notFound()
  }
  return (
    <section className='flex flex-1 flex-col gap-16 overflow-hidden'>
      <EditClient client={client} />
    </section>
  )
}
