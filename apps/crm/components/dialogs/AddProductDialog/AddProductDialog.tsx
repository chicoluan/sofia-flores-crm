'use client'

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
import { useState, type JSX } from 'react'
import { useForm } from 'react-hook-form'
import AddProductDialogBody from './AddProductDialogBody'

export default function AddProductDialog(): JSX.Element {
  const { type, isOpen, onClose } = useDialog()
  const [isUploading, setIsUploading] = useState(false)

  const isDialogOpen = isOpen && type === 'addProduct'

  const methods = useForm<ProductFormInput, unknown, ProductForm>({
    resolver: zodResolver(ProductSchema),
    defaultValues: {
      name: '',
      description: '',
      category: '',
      sku: '',
      isActive: true,
      variants: [
        {
          name: 'Padrão',
          quantity: 1,
          unit: 'unidade',
          price: 0,
          sku: '',
          isActive: true,
          sortOrder: 0,
        },
      ],
      images: [],
    },
  })

  const handleClose = (open: boolean) => {
    if (open || isUploading) {
      return
    }

    methods.reset()
    onClose()
  }

  const onSubmit = async (values: ProductForm) => {
    methods.clearErrors('root.server')

    try {
      await api.post('/products', values)

      methods.reset()
      onClose()
    } catch (error) {
      console.error('Não foi possível adicionar o produto.', error)

      methods.setError('root.server', {
        type: 'server',
        message: 'Não foi possível adicionar o produto. Tente novamente.',
      })
    }
  }

  return (
    <Dialog open={isDialogOpen} onOpenChange={handleClose}>
      <DialogContent className='max-w-2xl'>
        <DialogHeader>
          <DialogTitle>Adicionar novo produto</DialogTitle>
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

            {methods.formState.errors.root?.server?.message && (
              <p className='mt-3 text-destructive text-sm' role='alert'>
                {methods.formState.errors.root.server.message}
              </p>
            )}

            <DialogFooter className='pt-4'>
              <DialogClose asChild>
                <Button
                  disabled={isUploading || methods.formState.isSubmitting}
                  type='button'
                  variant='outline'
                >
                  Cancelar
                </Button>
              </DialogClose>

              <Button
                disabled={methods.formState.isSubmitting || isUploading}
                type='submit'
              >
                {isUploading
                  ? 'Enviando imagens...'
                  : methods.formState.isSubmitting
                    ? 'Salvando...'
                    : 'Adicionar ao estoque'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
