'use client'

import type { ProductFormInput } from '@sofiaflores/db/schemas/product/ProductSchema'
import { Plus, Trash2 } from '@sofiaflores/ui'
import { Button } from '@sofiaflores/ui/components/button'
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@sofiaflores/ui/components/form'
import { Input } from '@sofiaflores/ui/components/input'
import { useState, type JSX } from 'react'
import { useFieldArray, useFormContext } from 'react-hook-form'

export default function AddProductPriceDialog(): JSX.Element {
  const { control, setValue } = useFormContext<ProductFormInput>()
  const [hasVariants, setHasVariants] = useState(false)

  const variants = useFieldArray({
    control,
    name: 'variants',
  })

  const createVariant = (sortOrder: number) => ({
    name: '',
    quantity: 1,
    unit: 'unidade',
    price: 0,
    sku: '',
    isActive: true,
    sortOrder,
  })

  const enableVariants = () => {
    setValue('variants.0.name', '', { shouldDirty: true })
    variants.append(createVariant(variants.fields.length))
    setHasVariants(true)
  }

  const addVariant = () => {
    variants.append(createVariant(variants.fields.length))
  }

  const useSinglePrice = () => {
    variants.remove(variants.fields.slice(1).map((_, index) => index + 1))
    setValue('variants.0.name', 'Padrão', { shouldDirty: true })
    setHasVariants(false)
  }

  return (
    <section className='flex flex-col gap-3'>
      <div>
        <h3 className='font-medium text-sm'>Preço e variações</h3>
        <p className='mt-1 text-muted-foreground text-xs'>
          {hasVariants
            ? 'Defina um nome e um preço para cada opção do produto.'
            : 'Informe o preço do produto ou cadastre opções com preços diferentes.'}
        </p>
      </div>

      {!hasVariants ? (
        <>
          <FormField
            control={control}
            name='variants.0.price'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Preço (R$) *</FormLabel>
                <FormControl>
                  <Input
                    min='0'
                    placeholder='0,00'
                    step='0.01'
                    type='number'
                    value={field.value ?? ''}
                    onChange={(event) =>
                      field.onChange(
                        event.target.value === ''
                          ? undefined
                          : Number(event.target.value),
                      )
                    }
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            className='w-fit'
            onClick={enableVariants}
            type='button'
            variant='outline'
          >
            <Plus aria-hidden='true' />
            Adicionar variações
          </Button>
        </>
      ) : (
        <div className='flex flex-col gap-3'>
          {variants.fields.map((variant, index) => (
            <div
              className='grid grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)_auto] items-end gap-2'
              key={variant.id}
            >
              <FormField
                control={control}
                name={`variants.${index}.name` as const}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Opção *</FormLabel>
                    <FormControl>
                      <Input
                        placeholder='Ex.: 4 rosas, tamanho grande'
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
                name={`variants.${index}.price` as const}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Preço (R$) *</FormLabel>
                    <FormControl>
                      <Input
                        min='0'
                        placeholder='0,00'
                        step='0.01'
                        type='number'
                        value={field.value ?? ''}
                        onChange={(event) =>
                          field.onChange(
                            event.target.value === ''
                              ? undefined
                              : Number(event.target.value),
                          )
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                aria-label={`Remover variação ${index + 1}`}
                className='size-10'
                disabled={variants.fields.length === 1}
                onClick={() => variants.remove(index)}
                size='icon'
                type='button'
                variant='ghost'
              >
                <Trash2 aria-hidden='true' className='size-4' />
              </Button>
            </div>
          ))}

          <div className='flex flex-wrap gap-2'>
            <Button
              className='w-fit'
              onClick={addVariant}
              type='button'
              variant='outline'
            >
              <Plus aria-hidden='true' />
              Adicionar opção
            </Button>

            <Button
              className='w-fit'
              onClick={useSinglePrice}
              type='button'
              variant='ghost'
            >
              Usar um preço único
            </Button>
          </div>
        </div>
      )}
    </section>
  )
}
