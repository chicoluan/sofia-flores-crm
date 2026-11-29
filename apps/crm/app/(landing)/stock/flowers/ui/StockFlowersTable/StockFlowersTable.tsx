'use client'
import type { Flower } from '@sofiaflores/db'
import { ReactTable } from '@sofiaflores/ui'
import { useState, type JSX } from 'react'
import StockFlowersTableHeader from './StockFlowersTableHeader'
import { Table } from '@sofiaflores/ui/components/table'
import StockFlowersTableBody from './StockFloresTableBody'

type StockFlowersTableProps = {
  columns: ReactTable.ColumnDef<Flower>[]
  data: Flower[]
  pageSize?: number
}

export default function StockFlowersTable({
  columns,
  data,
  pageSize = 12,
}: StockFlowersTableProps): JSX.Element {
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
      <StockFlowersTableHeader table={table} />
      <StockFlowersTableBody table={table} />
    </Table>
  )
}
