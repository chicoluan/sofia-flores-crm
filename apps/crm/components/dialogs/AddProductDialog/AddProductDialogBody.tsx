'use client'

import type { JSX } from 'react'
import AddProductInformationsDialog from './AddProductInformationsDialog'
import AddProductPriceDialog from './AddProductPriceDialog'
import AddProductImagesDialog from './AddProductImagesDialog'

type AddProductDialogBody = {
  isUploading: boolean
  onUploadingChange: (isUploading: boolean) => void
}

export default function AddProductDialogBody({
  isUploading,
  onUploadingChange,
}: AddProductDialogBody): JSX.Element {
  return (
    <div className='flex max-h-[65vh] flex-col gap-6 overflow-y-auto px-1 py-2'>
      <AddProductInformationsDialog />
      <AddProductPriceDialog />

      <AddProductImagesDialog
        isUploading={isUploading}
        onUploadingChange={onUploadingChange}
      />
    </div>
    // <section className='flex flex-col gap-3'>
    //   <div>
    //     <h3 className='font-medium text-sm'>Informações do produto</h3>
    //     <p className='mt-1 text-muted-foreground text-xs'>
    //       Informe os dados principais do produto.
    //     </p>
    //   </div>

    //   <FormField
    //     control={control}
    //     name='name'
    //     render={({ field }) => (
    //       <FormItem>
    //         <FormLabel>Nome do produto *</FormLabel>
    //         <FormControl>
    //           <Input
    //             placeholder='Ex.: Buquê de rosas vermelhas'
    //             {...field}
    //             value={field.value ?? ''}
    //           />
    //         </FormControl>
    //         <FormMessage />
    //       </FormItem>
    //     )}
    //   />

    //   <FormField
    //     control={control}
    //     name='description'
    //     render={({ field }) => (
    //       <FormItem>
    //         <FormLabel>Descrição</FormLabel>
    //         <FormControl>
    //           <Textarea
    //             placeholder='Descreva os detalhes do produto...'
    //             rows={3}
    //             {...field}
    //             value={field.value ?? ''}
    //           />
    //         </FormControl>
    //         <FormMessage />
    //       </FormItem>
    //     )}
    //   />

    //   <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
    //     <FormField
    //       control={control}
    //       name='category'
    //       render={({ field }) => (
    //         <FormItem>
    //           <FormLabel>Categoria</FormLabel>
    //           <FormControl>
    //             <Input
    //               placeholder='Ex.: Buquês'
    //               {...field}
    //               value={field.value ?? ''}
    //             />
    //           </FormControl>
    //           <FormMessage />
    //         </FormItem>
    //       )}
    //     />

    //     <FormField
    //       control={control}
    //       name='sku'
    //       render={({ field }) => (
    //         <FormItem>
    //           <FormLabel>SKU</FormLabel>
    //           <FormControl>
    //             <Input
    //               placeholder='Código do produto'
    //               {...field}
    //               value={field.value ?? ''}
    //             />
    //           </FormControl>
    //           <FormMessage />
    //         </FormItem>
    //       )}
    //     />
    //   </div>
    // </section>
  )
}
