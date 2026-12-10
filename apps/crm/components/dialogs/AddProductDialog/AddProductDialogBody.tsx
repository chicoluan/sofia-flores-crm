'use client'

import type { ProductForm } from '@sofiaflores/db/schemas/product/ProductSchema'
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@sofiaflores/ui/components/form'
import { Input } from '@sofiaflores/ui/components/input'
import { Textarea } from '@sofiaflores/ui/components/textarea'
import type { JSX } from 'react'
import { useFormContext } from 'react-hook-form'

export default function AddProductDialogBody(): JSX.Element {
  const { control } = useFormContext<ProductForm>()
  return (
    <div className='-mx-4 no-scrollbar max-h-[50vh] overflow-y-auto px-4'>
      <section className='flex flex-col gap-2'>
        <h3 className='font-medium text-sm'>Informações do Produto</h3>
        <p className='text-muted-foreground text-xs'>
          Informe os dados principais do produto.
        </p>
        <FormField
          control={control}
          name='name'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nome do produto *</FormLabel>
              <FormControl>
                <Input placeholder='Ex.: Buquê de rosas vermelhas' {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name='description'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Descrição</FormLabel>
              <FormControl>
                <Textarea
                  placeholder='Descreva os detalhes do produto...'
                  rows={3}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
          <FormField
            control={control}
            name='category'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Categoria</FormLabel>
                <FormControl>
                  <Input placeholder='Ex.: Buquês' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={control}
            name='sku'
            render={({ field }) => (
              <FormItem>
                <FormLabel>SKU</FormLabel>
                <FormControl>
                  <Input placeholder='Código do produto' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </section>
    </div>
  )
}
