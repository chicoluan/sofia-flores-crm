'use client'
import type { Flower } from '@sofiaflores/db'
import { ReactTable } from '@sofiaflores/ui'
import { TableCell, TableRow } from '@sofiaflores/ui/components/table'
// import { useRouter } from 'next/navigation'
import type { JSX } from 'react'

type StockFlowersTableRowProps = {
  table: ReactTable.Table<Flower>
}

export default function StockFlowersTableRow({
  table,
}: StockFlowersTableRowProps): JSX.Element {
  //   const router = useRouter()
  const rows = table.getRowModel().rows

  return (
    <>
      {rows.length > 0 ? (
        rows.map((row) => (
          <TableRow
            key={row.id}
            className='cursor-pointer'
            onClick={() => console.log('clicked')}
            data-state={row.getIsSelected() && 'selected'}
          >
            {row.getVisibleCells().map((cell) => (
              <TableCell key={cell.id}>
                {ReactTable.flexRender(
                  cell.column.columnDef.cell,
                  cell.getContext(),
                )}
              </TableCell>
            ))}
          </TableRow>
        ))
      ) : (
        <TableRow>
          <TableCell
            colSpan={table.getAllLeafColumns().length}
            className='h-24 text-center'
          >
            Sem resultado
          </TableCell>
        </TableRow>
      )}
    </>
  )
}
