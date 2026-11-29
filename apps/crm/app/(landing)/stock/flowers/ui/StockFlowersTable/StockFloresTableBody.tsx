'use client'

import { TableBody } from '@sofiaflores/ui/components/table'
import type { JSX } from 'react'
import StockFlowersTableRow from './StockFlowersTableRow'
import type { ReactTable } from '@sofiaflores/ui'
import type { Flower } from '@sofiaflores/db'

type StockFlowersTableBodyProps = {
  table: ReactTable.Table<Flower>
}

export default function StockFlowersTableBody({
  table,
}: StockFlowersTableBodyProps): JSX.Element {
  return (
    <TableBody>
      <StockFlowersTableRow table={table} />
    </TableBody>
  )
}
