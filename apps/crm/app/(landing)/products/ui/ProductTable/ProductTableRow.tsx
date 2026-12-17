import { ReactTable } from '@sofiaflores/ui'
import { useRouter } from 'next/navigation'
import type { JSX } from 'react'
import type { ProductWithRelations } from '../../page'
import { TableCell, TableRow } from '@sofiaflores/ui/components/table'

type ProductTableRowProps = {
  table: ReactTable.Table<ProductWithRelations>
}

export default function ProductTableRow({
  table,
}: ProductTableRowProps): JSX.Element {
  const router = useRouter()
  const rows = table.getRowModel().rows

  return (
    <>
      {rows.length > 0 ? (
        rows.map((row) => (
          <TableRow
            className='cursor-pointer'
            onClick={() => router.push(`product/${row.original.id}`)}
            data-state={row.getIsSelected() && 'selected'}
            key={row.id}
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
