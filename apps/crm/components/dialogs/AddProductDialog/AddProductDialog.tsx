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
import { useState } from 'react'
import AddProductDialogBody from './AddProductDialogBody'

export default function AddProductDialog(): JSX.Element {
  const { type, isOpen, onClose } = useDialog()

  const isDialogOpen = isOpen && type === 'addProduct'
  const [isUploading, setIsUploading] = useState(false)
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
      await api.post('/products', values)
      onClose()
      methods.reset()
    } catch (error) {
      console.error('Não foi possível adicionar o produto.', error)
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
            <AddProductDialogBody
              isUploading={isUploading}
              onUploadingChange={setIsUploading}
            />

            <DialogFooter className='pt-4'>
              <DialogClose asChild>
                <Button variant='outline'>Cancelar</Button>
              </DialogClose>

              <Button
                type='submit'
                disabled={methods.formState.isSubmitting || isUploading}
              >
                {isUploading
                  ? 'Enviando imagens...'
                  : methods.formState.isSubmitting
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
