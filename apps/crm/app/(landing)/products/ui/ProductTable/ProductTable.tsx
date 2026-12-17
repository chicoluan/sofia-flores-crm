'use client'

import { ReactTable } from '@sofiaflores/ui'
import { Table } from '@sofiaflores/ui/components/table'
import { useState, type JSX } from 'react'
import ProductTableHeader from './ProductTableHeader'
import type { ProductWithRelations } from '../../page'
import ProductTableBody from './ProductTableBody'

type ProductTableProps = {
  columns: ReactTable.ColumnDef<ProductWithRelations>[]
  data: ProductWithRelations[]
  pageSize?: number
}

export default function ProductTable({
  columns,
  data,
  pageSize,
}: ProductTableProps): JSX.Element {
  const [sorting, setSorting] = useState<ReactTable.SortingState>([])
  const [columnFilters, setColumnFilters] =
    useState<ReactTable.ColumnFiltersState>([])
  const [rowSelection, setRowSelection] = useState({})

  const table = ReactTable.useReactTable({
    data,
    columns,
    getCoreRowModel: ReactTable.getCoreRowModel(),
    getPaginationRowModel: ReactTable.getPaginationRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: ReactTable.getSortedRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: ReactTable.getFilteredRowModel(),
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      rowSelection,
    },
    initialState: {
      pagination: {
        pageSize,
      },
    },
  })
  return (
    <Table>
      <ProductTableHeader table={table} />
      <ProductTableBody table={table} />
    </Table>
  )
}
