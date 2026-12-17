'use client'

import api from '@/lib/axios'
import type { ProductFormInput } from '@sofiaflores/db/schemas/product/ProductSchema'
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
import { useEffect, useRef, useState, type ChangeEvent, type JSX } from 'react'
import { useFormContext } from 'react-hook-form'

const MAX_IMAGE_SIZE = 10 * 1024 * 1024

const ACCEPTED_IMAGE_TYPES = new Set([
  'image/avif',
  'image/gif',
  'image/jpeg',
  'image/png',
  'image/webp',
])

type UploadedImage = {
  id: string
  file: File
  previewUrl: string
  status: 'uploading' | 'uploaded' | 'error'
  driveFileId?: string
}

type AddProductImagesDialogProps = {
  isUploading: boolean
  onUploadingChange: (isUploading: boolean) => void
}

async function uploadProductImage(file: File): Promise<string> {
  const { data } = await api.post<{ uploadUrl: string }>(
    '/uploads/google-drive',
    {
      fileName: file.name,
      mimeType: file.type,
      size: file.size,
    },
  )

  const response = await fetch(data.uploadUrl, {
    method: 'PUT',
    body: file,
  })

  if (!response.ok) {
    throw new Error('Falha no envio da imagem.')
  }

  const uploadedFile: { id: string } = await response.json()

  if (!uploadedFile.id) {
    throw new Error('O Google Drive não retornou o ID do arquivo.')
  }

  return uploadedFile.id
}

export default function AddProductImagesDialog({
  isUploading,
  onUploadingChange,
}: AddProductImagesDialogProps): JSX.Element {
  const { getValues, setValue } = useFormContext<ProductFormInput>()

  const [images, setImages] = useState<UploadedImage[]>([])
  const [selectionError, setSelectionError] = useState('')

  const imagesRef = useRef<UploadedImage[]>([])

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

    const validFiles = files.filter(
      (file) =>
        ACCEPTED_IMAGE_TYPES.has(file.type) && file.size <= MAX_IMAGE_SIZE,
    )

    const rejectedCount = files.length - validFiles.length

    setSelectionError(
      rejectedCount > 0
        ? 'Alguns arquivos foram ignorados. Use imagens compatíveis de até 10 MB.'
        : '',
    )

    if (validFiles.length === 0) {
      return
    }

    const newImages: UploadedImage[] = validFiles.map((file) => ({
      id: crypto.randomUUID(),
      file,
      previewUrl: URL.createObjectURL(file),
      status: 'uploading',
    }))

    setImages((current) => [...current, ...newImages])
    onUploadingChange(true)

    try {
      for (const image of newImages) {
        try {
          const driveFileId = await uploadProductImage(image.file)
          const currentImages = getValues('images') ?? []

          const uploadedImage = {
            storageKey: driveFileId,
            provider: 'google-drive' as const,
            fileName: image.file.name,
            mimeType: image.file.type,
            size: image.file.size,
            altText: image.file.name,
            isPrimary: currentImages.length === 0,
            sortOrder: currentImages.length,
          }

          setValue('images', [...currentImages, uploadedImage], {
            shouldDirty: true,
            shouldValidate: true,
          })

          setImages((current) =>
            current.map((item) =>
              item.id === image.id
                ? { ...item, status: 'uploaded', driveFileId }
                : item,
            ),
          )
        } catch (error) {
          console.error(`Falha ao enviar ${image.file.name}.`, error)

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
    if (image.status === 'uploading') {
      return
    }

    URL.revokeObjectURL(image.previewUrl)

    setImages((current) => current.filter((item) => item.id !== image.id))

    if (!image.driveFileId) {
      return
    }

    const remainingImages = (getValues('images') ?? [])
      .filter((item) => item.storageKey !== image.driveFileId)
      .map((item, index) => ({
        ...item,
        isPrimary: index === 0,
        sortOrder: index,
      }))

    setValue('images', remainingImages, {
      shouldDirty: true,
      shouldValidate: true,
    })
  }

  return (
    <section className='flex flex-col gap-3'>
      <div>
        <h3 className='font-medium text-sm'>Imagens do produto</h3>
        <p className='mt-1 text-muted-foreground text-xs'>
          Adicione imagens em JPG, PNG, WebP, GIF ou AVIF (até 10 MB cada).
        </p>
      </div>

      <div className='relative flex min-h-28 flex-col items-center justify-center gap-2 rounded-lg border border-dashed bg-muted/30 px-4 py-5 text-center transition-colors hover:bg-muted/60'>
        <Input
          accept='image/avif,image/gif,image/jpeg,image/png,image/webp'
          aria-label='Selecionar imagens do produto'
          className='absolute inset-0 h-full cursor-pointer opacity-0'
          disabled={isUploading}
          multiple
          onChange={handleImageSelection}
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
        <ul aria-label='Imagens selecionadas' className='flex flex-col gap-2'>
          {images.map((image) => (
            <li
              className='flex items-center gap-3 rounded-lg border bg-background p-2'
              key={image.id}
            >
              <img
                alt={image.file.name}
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
                disabled={image.status === 'uploading'}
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
  )
}
