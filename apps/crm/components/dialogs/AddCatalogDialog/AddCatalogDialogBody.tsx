'use client'

import type { CatalogFormInput } from '@sofiaflores/db/schemas/catalog/CatalogSchema'
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@sofiaflores/ui/components/form'
import { Input } from '@sofiaflores/ui/components/input'
import { Separator } from '@sofiaflores/ui/components/separator'
import { Switch } from '@sofiaflores/ui/components/switch'
import { Textarea } from '@sofiaflores/ui/components/textarea'
import type { JSX } from 'react'
import { useFormContext } from 'react-hook-form'

export default function AddCatalogDialogBody(): JSX.Element {
  const { control } = useFormContext<CatalogFormInput>()

  return (
    <div className='flex flex-col gap-4'>
      <div className='flex flex-col gap-3'>
        <h3 className='font-medium text-sm'>Informações do catálogo</h3>

        <FormField
          control={control}
          name='name'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nome do catálogo *</FormLabel>
              <FormControl>
                <Input placeholder='Ex: Buquês' {...field} />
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
                  placeholder='Descreva este catálogo...'
                  rows={3}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <Separator />

      <div className='flex flex-col gap-3'>
        <h3 className='font-medium text-sm'>Configurações</h3>

        <FormField
          control={control}
          name='isActive'
          render={({ field }) => (
            <FormItem className='flex flex-row items-center justify-between rounded-lg border p-3'>
              <div className='space-y-1'>
                <FormLabel>Catálogo ativo</FormLabel>
                <p className='text-muted-foreground text-xs'>
                  Catálogos inativos não serão exibidos na loja.
                </p>
              </div>

              <FormControl>
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
            </FormItem>
          )}
        />
      </div>
    </div>
  )
}
