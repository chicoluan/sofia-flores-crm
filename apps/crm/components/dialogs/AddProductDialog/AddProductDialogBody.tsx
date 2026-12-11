'use client'

import type { ProductForm } from '@sofiaflores/db/schemas/product/ProductSchema'
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@sofiaflores/ui/components/form'
import {
  Check,
  ExternalLink,
  ImagePlus,
  LoaderCircle,
  Paperclip,
  X,
} from '@sofiaflores/ui'
import { Button } from '@sofiaflores/ui/components/button'
import { Input } from '@sofiaflores/ui/components/input'
import { Textarea } from '@sofiaflores/ui/components/textarea'
import api from '@/lib/axios'
import { useEffect, useRef, useState, type ChangeEvent, type JSX } from 'react'
import { useFormContext } from 'react-hook-form'

type UploadedImage = {
  id: string
  file: File
  previewUrl: string
  status: 'uploading' | 'uploaded' | 'error'
  driveFileId?: string
}

const maxImageSize = 10 * 1024 * 1024
const acceptedImageTypes = new Set([
  'image/avif',
  'image/gif',
  'image/jpeg',
  'image/png',
  'image/webp',
])

async function uploadImage(file: File): Promise<string> {
  const { data } = await api.post<{ uploadUrl: string }>(
    '/uploads/google-drive',
    { fileName: file.name, mimeType: file.type, size: file.size },
  )
  const response = await fetch(data.uploadUrl, {
    method: 'PUT',
    body: file,
  })

  if (!response.ok) {
    throw new Error('Falha no envio')
  }

  const uploadedFile: { id: string } = await response.json()
  return uploadedFile.id
}

type AddProductDialogBodyProps = {
  isUploading: boolean
  onUploadingChange: (isUploading: boolean) => void
}

export default function AddProductDialogBody({
  isUploading,
  onUploadingChange,
}: AddProductDialogBodyProps): JSX.Element {
  const { control } = useFormContext<ProductForm>()
  const [images, setImages] = useState<UploadedImage[]>([])
  const [selectionError, setSelectionError] = useState('')
  const imagesRef = useRef(images)

  useEffect(() => {
    imagesRef.current = images
  }, [images])

  useEffect(
    () => () => {
      for (const image of imagesRef.current) {
        URL.revokeObjectURL(image.previewUrl)
      }
    },
    [],
  )

  const handleImageSelection = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.currentTarget.files ?? [])
    event.currentTarget.value = ''

    const rejectedCount = files.filter(
      (file) => !acceptedImageTypes.has(file.type) || file.size > maxImageSize,
    ).length
    const validFiles = files.filter(
      (file) => acceptedImageTypes.has(file.type) && file.size <= maxImageSize,
    )
    setSelectionError(
      rejectedCount > 0
        ? 'Alguns arquivos foram ignorados. Use imagens compatíveis de até 10 MB.'
        : '',
    )
    const newImages = validFiles.map((file) => ({
      id: crypto.randomUUID(),
      file,
      previewUrl: URL.createObjectURL(file),
      status: 'uploading' as const,
    }))

    if (newImages.length === 0) {
      return
    }

    onUploadingChange(true)
    setImages((current) => [...current, ...newImages])

    try {
      for (const image of newImages) {
        try {
          const driveFileId = await uploadImage(image.file)
          setImages((current) =>
            current.map((item) =>
              item.id === image.id
                ? { ...item, status: 'uploaded', driveFileId }
                : item,
            ),
          )
        } catch {
          setImages((current) =>
            current.map((item) =>
              item.id === image.id ? { ...item, status: 'error' } : item,
            ),
          )
        }
      }
    } finally {
      onUploadingChange(false)
    }
  }

  const removeImage = (image: UploadedImage) => {
    URL.revokeObjectURL(image.previewUrl)
    setImages((current) => current.filter((item) => item.id !== image.id))
  }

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

      <section className='mt-6 flex flex-col gap-3'>
        <div>
          <h3 className='font-medium text-sm'>Imagens do produto</h3>
          <p className='mt-1 text-muted-foreground text-xs'>
            Adicione imagens em JPG, PNG, WebP, GIF ou AVIF (até 10 MB cada).
          </p>
        </div>

        <div className='relative flex min-h-28 flex-col items-center justify-center gap-2 rounded-lg border border-dashed bg-muted/30 px-4 py-5 text-center transition-colors hover:bg-muted/60'>
          <Input
            aria-label='Selecionar imagens do produto'
            accept='image/avif,image/gif,image/jpeg,image/png,image/webp'
            className='absolute inset-0 h-full cursor-pointer opacity-0'
            multiple
            onChange={handleImageSelection}
            disabled={isUploading}
            type='file'
          />
          <span className='flex size-9 items-center justify-center rounded-full border bg-background text-muted-foreground'>
            <ImagePlus aria-hidden='true' className='size-4' />
          </span>
          <span className='text-sm'>
            <span className='font-medium text-primary'>Clique para anexar</span>{' '}
            ou escolha imagens do seu dispositivo
          </span>
          <span className='text-muted-foreground text-xs'>
            Até 10 MB por imagem
          </span>
        </div>
        {selectionError && (
          <p className='text-destructive text-xs' role='alert'>
            {selectionError}
          </p>
        )}

        {images.length > 0 && (
          <ul className='flex flex-col gap-2' aria-label='Imagens selecionadas'>
            {images.map((image) => (
              <li
                className='flex items-center gap-3 rounded-lg border bg-background p-2'
                key={image.id}
              >
                <img
                  alt=''
                  className='size-12 rounded-md border object-cover'
                  src={image.previewUrl}
                />
                <span className='min-w-0 flex-1'>
                  <span className='block truncate font-medium text-sm'>
                    {image.file.name}
                  </span>
                  <span className='flex items-center gap-1 text-muted-foreground text-xs'>
                    {image.status === 'uploading' && (
                      <>
                        <LoaderCircle className='size-3 animate-spin' />
                        Enviando para o Google Drive...
                      </>
                    )}
                    {image.status === 'uploaded' && image.driveFileId && (
                      <a
                        className='inline-flex items-center gap-1 text-emerald-700 hover:underline'
                        href={`https://drive.google.com/file/d/${image.driveFileId}/view`}
                        rel='noreferrer'
                        target='_blank'
                      >
                        <Check className='size-3 text-emerald-600' />
                        Enviada ao Drive
                        <ExternalLink aria-hidden='true' className='size-3' />
                      </a>
                    )}
                    {image.status === 'error' && (
                      <>
                        <Paperclip className='size-3 text-destructive' />
                        Falha no envio. Remova e tente novamente.
                      </>
                    )}
                  </span>
                </span>
                <Button
                  aria-label={`Remover ${image.file.name}`}
                  className='size-8 shrink-0'
                  onClick={() => removeImage(image)}
                  size='icon'
                  type='button'
                  variant='ghost'
                >
                  <X aria-hidden='true' className='size-4' />
                </Button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
