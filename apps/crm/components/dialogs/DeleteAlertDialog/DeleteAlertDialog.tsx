'use client'

import api from '@/lib/axios'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@sofiaflores/ui/components/alert-dialog'
import { useRouter } from 'next/navigation'
import { useState, type JSX } from 'react'

type DeleteAlertDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  entityId: string
  entityName: string
  endpoint: string
}

export default function DeleteAlertDialog({
  open,
  onOpenChange,
  entityId,
  entityName,
  endpoint,
}: DeleteAlertDialogProps): JSX.Element {
  const router = useRouter()
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    try {
      setIsDeleting(true)

      await api.delete(`${endpoint}/${entityId}`)

      onOpenChange(false)
      router.refresh()
    } catch (error) {
      console.error(`Error deleting ${entityName}:`, error)
    } finally {
      setIsDeleting(false)
    }
  }
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Excluir {entityName}?</AlertDialogTitle>
          <AlertDialogDescription>
            Esta ação não poderá ser desfeita. Tem certeza de que deseja excluir
            este {entityName.toLowerCase()}?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isDeleting}>Cancelar</AlertDialogCancel>

          <AlertDialogAction
            onClick={(event) => {
              event.preventDefault()
              event.stopPropagation()
              return handleDelete()
            }}
            disabled={isDeleting}
            className='bg-destructive text-white hover:bg-destructive/90'
          >
            {isDeleting ? 'Excluindo...' : 'Excluir'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
