'use client'

import type { Catalog } from '@sofiaflores/db'
import { ArrowUpDown, type ReactTable } from '@sofiaflores/ui'
import { Button } from '@sofiaflores/ui/components/button'
import { Checkbox } from '@sofiaflores/ui/components/checkbox'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import CatalogTableDropdownActions from './CatálogoTableDropdownActions'

export const CatalogColumns: ReactTable.ColumnDef<Catalog>[] = [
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
    accessorKey: 'name',
    id: 'name',
    header: ({ column }) => {
      return (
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
      )
    },
    cell: ({ cell }) => (
      <p className='line-clamp-1 flex flex-1 items-center truncate'>
        {cell.row.original.name}
      </p>
    ),
  },
  {
    accessorKey: 'isActive',
    id: 'isActive',
    header: 'Status',
    cell: ({ row }) => (
      <span
        className={`inline-flex items-center rounded-full px-2.5 py-1 font-medium text-xs ${
          row.original.isActive
            ? 'bg-green-100 text-green-700'
            : 'bg-gray-100 text-gray-600'
        }`}
      >
        {row.original.isActive ? 'Ativo' : 'Inativo'}
      </span>
    ),
  },
  {
    accessorKey: 'createdAt',
    id: 'createdAt',
    header: ({ column }) => (
      <div className='flex items-center'>
        Criado em
        <Button
          variant='ghost'
          size='icon'
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          <ArrowUpDown className='h-4 w-4' />
        </Button>
      </div>
    ),
    cell: ({ row }) => (
      <span className='text-muted-foreground'>
        {format(new Date(row.original.createdAt), 'dd/MM/yyyy', {
          locale: ptBR,
        })}
      </span>
    ),
  },
  {
    id: 'actions',
    cell: ({ row }) => (
      <CatalogTableDropdownActions
        catalogId={row.original.id}
        isActive={row.original.isActive}
      />
    ),
  },
]
