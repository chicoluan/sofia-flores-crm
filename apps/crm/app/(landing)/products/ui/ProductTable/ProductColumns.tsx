'use client'

import { ArrowUpDown, type ReactTable } from '@sofiaflores/ui'
import { Checkbox } from '@sofiaflores/ui/components/checkbox'
import Image from 'next/image'
import type { ProductWithRelations } from '../../page'
import { Button } from '@sofiaflores/ui/components/button'
import ProductTableDropdownActions from './ProductTableDropdownActions'

export const ProductColumns: ReactTable.ColumnDef<ProductWithRelations>[] = [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && 'indeterminate')
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label='Selecionar Todos'
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onClick={(event) => event.stopPropagation()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label='Selecionar item'
      />
    ),
  },
  {
    id: 'image',
    cell: ({ row }) => {
      const image = row.original.images[0]

      return (
        <div className='relative size-12 overflow-hidden rounded-md'>
          {image ? (
            <Image
              src={image.url ?? ''}
              alt={image.altText ?? row.original.name}
              fill
              sizes='48px'
              className='object-cover'
            />
          ) : (
            <div className='flex size-full items-center justify-center bg-muted'>
              Sem imagem
            </div>
          )}
        </div>
      )
    },
  },
  {
    accessorKey: 'Nome',
    id: 'name',
    header: ({ column }) => (
      <div className='flex items-center'>
        Nome
        <Button
          variant='ghost'
          size='icon'
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          <ArrowUpDown className='h-4 w-4' />
        </Button>
      </div>
    ),
    cell: ({ cell }) => (
      <p className='line-clamp-1 flex flex-1 items-center truncate'>
        {cell.row.original.name}
      </p>
    ),
  },
  {
    id: 'actions',
    cell: ({ row }) => (
      <ProductTableDropdownActions productId={row.original.id} />
    ),
  },
]
