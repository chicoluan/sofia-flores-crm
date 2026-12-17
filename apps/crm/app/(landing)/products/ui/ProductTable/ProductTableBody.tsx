'use client'

import type { ReactTable } from '@sofiaflores/ui'
import { TableBody } from '@sofiaflores/ui/components/table'
import type { JSX } from 'react'
import type { ProductWithRelations } from '../../page'
import ProductTableRow from './ProductTableRow'

type ProductTableBodyProps = {
  table: ReactTable.Table<ProductWithRelations>
}

export default function ProductTableBody({
  table,
}: ProductTableBodyProps): JSX.Element {
  return (
    <TableBody>
      <ProductTableRow table={table} />
    </TableBody>
  )
}
