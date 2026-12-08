import { useDialog } from '@/hooks/store/use-dialog-store'
import api from '@/lib/axios'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  CatalogSchema,
  type Catalog,
  type CatalogFormInput,
} from '@sofiaflores/db/schemas/catalog/CatalogSchema'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@sofiaflores/ui/components/dialog'
import { Form } from '@sofiaflores/ui/components/form'
import { useRouter } from 'next/navigation'
import type { JSX } from 'react'
import { useForm } from 'react-hook-form'
import AddCatalogDialogBody from './AddCatalogDialogBody'
import { Button } from '@sofiaflores/ui/components/button'

export default function AddCatalogDialog(): JSX.Element {
  const { isOpen, onClose, type, data } = useDialog()
  const router = useRouter()
  console.log(data)
  const isDialogOpen = isOpen && type === 'addCatalog'

  const methods = useForm<CatalogFormInput, unknown, Catalog>({
    resolver: zodResolver(CatalogSchema),
    defaultValues: {
      name: '',
      description: '',
      isActive: true,
    },
  })

  const onSubmitForm = async (values: Catalog) => {
    try {
      await api.post('/catalogs', values)

      onClose()
      methods.reset()
      router.refresh()
    } catch (error) {
      console.error('Error creating catalog:', error)
    }
  }
  return (
    <Dialog open={isDialogOpen} onOpenChange={onClose}>
      <DialogContent className='max-w-md'>
        <DialogHeader>
          <DialogTitle>Adicionar Novo Catálogo</DialogTitle>
          <DialogDescription>
            Preencha os dados abaixo para o seu novo catálogo
          </DialogDescription>
        </DialogHeader>

        <Form {...methods}>
          <form onSubmit={methods.handleSubmit(onSubmitForm)}>
            <AddCatalogDialogBody />

            <DialogFooter className='pt-4'>
              <DialogClose asChild>
                <Button variant='outline'>Cancelar</Button>
              </DialogClose>

              <Button type='submit' disabled={methods.formState.isSubmitting}>
                {methods.formState.isSubmitting
                  ? 'Adicionando...'
                  : 'Adicionar catálogo'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
