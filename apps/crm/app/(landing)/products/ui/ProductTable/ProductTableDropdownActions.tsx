'use client'

import DeleteAlertDialog from '@/components/dialogs/DeleteAlertDialog/DeleteAlertDialog'
import { useDialog } from '@/hooks/store/use-dialog-store'
import { MoreHorizontal, Pencil, Trash } from '@sofiaflores/ui'
import { Button } from '@sofiaflores/ui/components/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@sofiaflores/ui/components/dropdown-menu'
import { useState, type JSX } from 'react'

type ProductTableDropdownActionsProps = {
  productId: string
}

export default function ProductTableDropdownActions({
  productId,
}: ProductTableDropdownActionsProps): JSX.Element {
  const { onOpen } = useDialog()
  const [deleteOpen, setDeleteOpen] = useState(false)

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
              onOpen('editProduct', { productId })
            }}
            className='flex cursor-pointer items-center justify-between'
          >
            Editar <Pencil className='h-4 w-4' />
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={(event) => {
              event.preventDefault()
              event.stopPropagation()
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
        entityId={productId}
        entityName='Produto'
        endpoint='/products'
      />
    </>
  )
}
