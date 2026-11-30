import type { JSX } from 'react'
import DashboardContent from './ui/DashboardContent'
import { auth } from '@sofiaflores/better-auth/auth'
import { headers } from 'next/headers'

export default async function DashboardPage(): Promise<JSX.Element | null> {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session?.user) {
    return null
  }
  return (
    <header className='flex h-16 flex-1 shrink-0 flex-col gap-4 p-8 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12'>
      <h2 className='font-medium text-lg'>Dashboard</h2>
      <DashboardContent user={session?.user} />
    </header>
  )
}
