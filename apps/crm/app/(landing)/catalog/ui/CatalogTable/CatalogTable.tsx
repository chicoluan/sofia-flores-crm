'use client'

import type { Catalog } from '@sofiaflores/db'
import { ReactTable } from '@sofiaflores/ui'
import { Table } from '@sofiaflores/ui/components/table'
import { useState, type JSX } from 'react'
import CatalogoTableHeader from './CatalogoTableHeader'
import CatalogTableBody from './ CatalogoTableBody'

type CatalogTableProps = {
  columns: ReactTable.ColumnDef<Catalog>[]
  data: Catalog[]
  pageSize?: number
}

export default function CatalogTable({
  columns,
  data,
  pageSize,
}: CatalogTableProps): JSX.Element {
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
      <CatalogoTableHeader table={table} />
      <CatalogTableBody table={table} />
    </Table>
  )
}
