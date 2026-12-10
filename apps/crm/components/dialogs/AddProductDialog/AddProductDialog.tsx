import { useDialog } from '@/hooks/store/use-dialog-store'
import api from '@/lib/axios'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  ProductSchema,
  type ProductForm,
  type ProductFormInput,
} from '@sofiaflores/db/schemas/product/ProductSchema'
import { Button } from '@sofiaflores/ui/components/button'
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
import type { JSX } from 'react'
import { useForm } from 'react-hook-form'
import AddProductDialogBody from './AddProductDialogBody'

export default function AddProductDialog(): JSX.Element {
  const { data, type, isOpen, onClose } = useDialog()

  const isDialogOpen = isOpen && type === 'addProduct'
  console.log(data)
  const methods = useForm<ProductFormInput, unknown, ProductForm>({
    resolver: zodResolver(ProductSchema),
    defaultValues: {
      name: '',
      description: '',
      category: '',
      sku: '',
      isActive: true,
    },
  })

  const onSubmit = async (values: ProductForm) => {
    try {
      const { data } = await api.post('/products', values)
      console.log(data)
      onClose()
      methods.reset()
    } catch (error) {
      console.error(error)
    }
  }
  return (
    <Dialog open={isDialogOpen} onOpenChange={onClose}>
      <DialogContent className='max-w-lg'>
        <DialogHeader>
          <DialogTitle>Adicionar Novo Produto</DialogTitle>
          <DialogDescription>
            Cadastre um novo produto para adicionar ao seu catálogo.
          </DialogDescription>
        </DialogHeader>

        <Form {...methods}>
          <form onSubmit={methods.handleSubmit(onSubmit)}>
            <AddProductDialogBody />

            <DialogFooter className='pt-4'>
              <DialogClose asChild>
                <Button variant='outline'>Cancelar</Button>
              </DialogClose>

              <Button type='submit' disabled={methods.formState.isSubmitting}>
                {methods.formState.isSubmitting
                  ? 'Salvando...'
                  : 'Adicionar ao Estoque'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
