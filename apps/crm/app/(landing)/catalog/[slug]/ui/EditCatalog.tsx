import AddCatalogDialogBody from '@/components/dialogs/AddCatalogDialog/AddCatalogDialogBody'
import api from '@/lib/axios'
import { zodResolver } from '@hookform/resolvers/zod'
import type { Catalog } from '@sofiaflores/db'
import {
  CatalogSchema,
  type CatalogFormInput,
} from '@sofiaflores/db/schemas/catalog/CatalogSchema'
import { Button } from '@sofiaflores/ui/components/button'
import { Form } from '@sofiaflores/ui/components/form'
import Page from '@sofiaflores/ui/components/page'
import { useRouter } from 'next/navigation'
import { useState, type JSX } from 'react'
import { useForm } from 'react-hook-form'

type EditCatalogProps = {
  catalog: Catalog
}

export default function EditCatalog({
  catalog,
}: EditCatalogProps): JSX.Element {
  const router = useRouter()
  const [submitError, setSubmitError] = useState<string | null>(null)

  const methods = useForm<CatalogFormInput, unknown, CatalogFormInput>({
    resolver: zodResolver(CatalogSchema),
    defaultValues: {
      name: catalog.name,
      description: catalog.description ?? '',
      isActive: catalog.isActive,
    },
  })

  const onSubmit = async (values: CatalogFormInput) => {
    setSubmitError(null)

    try {
      await api.put(`/catalogs/${catalog.id}`, values)
      router.refresh()
    } catch {
      setSubmitError('Não foi possível salvar as alterações. Tente novamente.')
    }
  }

  return (
    <Page>
      <Page.Header className='flex flex-wrap items-center justify-between gap-4'>
        <Page.Title>Editar Catálogo</Page.Title>
        <div className='flex items-center gap-3'>
          <Button
            type='button'
            variant='outline'
            disabled={methods.formState.isSubmitting}
            onClick={() => {
              methods.reset()
              setSubmitError(null)
            }}
          >
            Cancelar
          </Button>

          <Button
            type='submit'
            form='edit-catalog-form'
            disabled={methods.formState.isSubmitting}
          >
            {methods.formState.isSubmitting ? 'Salvando...' : 'Salvar'}
          </Button>
        </div>
      </Page.Header>

      <Page.Content className='px-6 pb-10 lg:px-8'>
        <div className='mx-auto w-full max-w-3xl rounded-xl border bg-card p-5 shadow-sm sm:p-8'>
          <div className='mb-6'>
            <h2 className='font-semibold text-lg'>Informações do catálogo</h2>
            <p className='mt-1 text-muted-foreground text-sm'>
              Atualize o nome, a descrição e o status do catálogo.
            </p>
          </div>
        </div>

        <Form {...methods}>
          <form
            id='edit-catalog-form'
            className='flex flex-col gap-6'
            onSubmit={methods.handleSubmit(onSubmit)}
          >
            <AddCatalogDialogBody />
            {submitError && (
              <p role='alert' className='text-destructive text-sm'>
                {submitError}
              </p>
            )}
          </form>
        </Form>
      </Page.Content>
    </Page>
  )
}
