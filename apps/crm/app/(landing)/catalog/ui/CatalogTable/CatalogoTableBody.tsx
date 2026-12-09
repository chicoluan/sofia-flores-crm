'use client'

import type { Catalog } from '@sofiaflores/db'
import type { ReactTable } from '@sofiaflores/ui'
import { TableBody } from '@sofiaflores/ui/components/table'
import type { JSX } from 'react'
import CatalogTableRow from './CatalogTableRow'

type CatalogTableBodyProps = {
  table: ReactTable.Table<Catalog>
}

export default function CatalogTableBody({
  table,
}: CatalogTableBodyProps): JSX.Element {
  return (
    <TableBody>
      <CatalogTableRow table={table} />
    </TableBody>
  )
}
