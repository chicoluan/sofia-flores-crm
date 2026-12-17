'use client'

import type { ProductFormInput } from '@sofiaflores/db/schemas/product/ProductSchema'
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

export default function AddProductInformationsDialog(): JSX.Element {
  const { control } = useFormContext<ProductFormInput>()

  return (
    <section className='flex flex-col gap-3'>
      <div>
        <h3 className='font-medium text-sm'>Informações do produto</h3>
        <p className='mt-1 text-muted-foreground text-xs'>
          Informe os dados principais do produto.
        </p>
      </div>

      <FormField
        control={control}
        name='name'
        render={({ field }) => (
          <FormItem>
            <FormLabel>Nome do produto *</FormLabel>
            <FormControl>
              <Input
                placeholder='Ex.: Buquê de rosas vermelhas'
                {...field}
                value={field.value ?? ''}
              />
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
                value={field.value ?? ''}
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
                <Input
                  placeholder='Ex.: Buquês'
                  {...field}
                  value={field.value ?? ''}
                />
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
                <Input
                  placeholder='Código do produto'
                  {...field}
                  value={field.value ?? ''}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </section>
  )
}
