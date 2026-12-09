import type { JSX } from 'react'
import FlowersHeader from './ui/FlowersHeader'
import StockFlowersTable from './ui/StockFlowersTable/StockFlowersTable'
import { StockFlowersColumns } from './ui/StockFlowersTable/StockFlowersColumns'
import fetchAllStockFlowers from '@/lib/dal/stock'

export default async function StockFlowersPage(): Promise<JSX.Element> {
  const flowerStock = await fetchAllStockFlowers()
  console.log('flowerStock:', flowerStock)
  return (
    <section className='flex flex-1 flex-col gap-16 overflow-hidden px-10 py-16'>
      <FlowersHeader />
      <StockFlowersTable
        columns={StockFlowersColumns}
        pageSize={8}
        data={flowerStock}
      />
    </section>
  )
}
