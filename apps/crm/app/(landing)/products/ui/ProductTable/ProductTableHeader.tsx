'use client'

import { ReactTable } from '@sofiaflores/ui'
import {
  TableHead,
  TableHeader,
  TableRow,
} from '@sofiaflores/ui/components/table'
import type { JSX } from 'react'

type ProductTableHeaderProps<TData> = {
  table: ReactTable.Table<TData>
}
export default function ProductTableHeader<TData>({
  table,
}: ProductTableHeaderProps<TData>): JSX.Element {
  return (
    <TableHeader>
      {table.getHeaderGroups().map((headerGroup) => (
        <TableRow key={headerGroup.id}>
          {headerGroup.headers.map((header) => (
            <TableHead key={header.id}>
              {header.isPlaceholder
                ? null
                : ReactTable.flexRender(
                    header.column.columnDef.header,
                    header.getContext(),
                  )}
            </TableHead>
          ))}
        </TableRow>
      ))}
    </TableHeader>
  )
}
