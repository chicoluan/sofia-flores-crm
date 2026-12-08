'use client'

import DeleteAlertDialog from '@/components/dialogs/DeleteAlertDialog/DeleteAlertDialog'
import { useDialog } from '@/hooks/store/use-dialog-store'
import api from '@/lib/axios'
import { MoreHorizontal, Trash, Pencil, Power } from '@sofiaflores/ui'
import { Button } from '@sofiaflores/ui/components/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@sofiaflores/ui/components/dropdown-menu'
import { useRouter } from 'next/navigation'
import { useState, type JSX } from 'react'

type CatalogTableDropdownActionsProps = {
  catalogId: string
  isActive: boolean
}

export default function CatalogTableDropdownActions({
  catalogId,
  isActive,
}: CatalogTableDropdownActionsProps): JSX.Element {
  const router = useRouter()
  const { onOpen } = useDialog()
  const [deleteOpen, setDeleteOpen] = useState(false)

  const handleActiveCatalog = async () => {
    try {
      await api.patch(`/catalogs/${catalogId}`, {
        isActive: !isActive,
      })

      router.refresh()
    } catch (error) {
      console.error(error)
    }
  }
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant='ghost'
            className='h-8 w-8 p-0'
            onClick={(event) => event.stopPropagation()}
          >
            <MoreHorizontal className='h-4 w-4' />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align='end'>
          <DropdownMenuItem
            onClick={(event) => {
              event.stopPropagation()
              onOpen('editCatalog', { catalogId })
            }}
            className='flex cursor-pointer items-center justify-between'
          >
            Editar <Pencil className='h-4 w-4' />
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={(event) => {
              event.stopPropagation()
              handleActiveCatalog()
            }}
            className='flex cursor-pointer items-center justify-between'
          >
            {isActive ? 'Desativar' : 'Ativar'}
            <Power className='h-4 w-4' />
          </DropdownMenuItem>

          <DropdownMenuItem
            onSelect={(event) => {
              event.preventDefault()
              setDeleteOpen(true)
            }}
            className='flex cursor-pointer items-center justify-between text-destructive'
          >
            Excluir <Trash className='h-4 w-4' />
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <DeleteAlertDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        entityId={catalogId}
        entityName='Catálogo'
        endpoint='/catalogs'
      />
    </>
  )
}
