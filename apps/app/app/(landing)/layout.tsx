import Layout from '@sofiaflores/ui/components/layout'
import type { JSX, ReactNode } from 'react'
import Header from './components/Header'

type LandingLayoutProps = {
  children: ReactNode
}

export default async function LadingLayout({
  children,
}: LandingLayoutProps): Promise<JSX.Element> {
  return (
    <Layout className='flex min-h-screen w-full flex-col'>
      <Header />
      <Layout.Content className='flex flex-1 flex-col px-0 pt-20'>
        {children}
      </Layout.Content>
    </Layout>
  )
}
