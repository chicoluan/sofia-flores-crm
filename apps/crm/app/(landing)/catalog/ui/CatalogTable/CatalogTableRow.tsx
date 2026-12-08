import type { Catalog } from '@sofiaflores/db'
import { ReactTable } from '@sofiaflores/ui'
import { TableCell, TableRow } from '@sofiaflores/ui/components/table'
import { useRouter } from 'next/navigation'
import type { JSX } from 'react'

type CatalogTableRowProps = {
  table: ReactTable.Table<Catalog>
}

export default function CatalogTableRow({
  table,
}: CatalogTableRowProps): JSX.Element {
  const router = useRouter()
  const rows = table.getRowModel().rows

  return (
    <>
      {rows.length > 0 ? (
        rows.map((row) => (
          <TableRow
            className='cursor-pointer'
            onClick={() => router.push(`catalog/${row.original.slug}`)}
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
