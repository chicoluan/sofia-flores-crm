'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import type { Client } from '@sofiaflores/db'
import {
  ClientFormSchema,
  type ClientForm,
  type ClientFormInput,
} from '@sofiaflores/db/schemas/clients/ClientFormSchema'
import { Button } from '@sofiaflores/ui/components/button'
import { Form } from '@sofiaflores/ui/components/form'
import Page from '@sofiaflores/ui/components/page'
import type { JSX } from 'react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import AddClientDialogBody from '@/components/dialogs/AddClientDialog/AddClientDialogBody'
import api from '@/lib/axios'
import { useRouter } from 'next/navigation'

type EditClientProps = {
  client: Client
}

export default function EditClient({ client }: EditClientProps): JSX.Element {
  const router = useRouter()
  const [submitError, setSubmitError] = useState<string | null>(null)
  const methods = useForm<ClientFormInput, unknown, ClientForm>({
    resolver: zodResolver(ClientFormSchema),
    defaultValues: {
      firstName: client.firstname,
      lastName: client.lastname ?? '',
      cpf: client.cpf ?? '',
      birthday: client.birthday?.toISOString().slice(0, 10) ?? '',
      phone: client.phone ?? '',
      email: client.email ?? '',
      notes: client.notes ?? '',
    },
  })

  const onSubmit = async (values: ClientForm) => {
    setSubmitError(null)
    try {
      await api.put(`/clients/${client.id}`, values)
      router.refresh()
    } catch {
      setSubmitError('Não foi possível salvar as alterações. Tente novamente.')
    }
  }

  return (
    <Page>
      <Page.Header className='flex flex-wrap items-center justify-between gap-4'>
        <Page.Title>Editar cliente</Page.Title>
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
            form='edit-client-form'
            disabled={methods.formState.isSubmitting}
          >
            {methods.formState.isSubmitting ? 'Salvando...' : 'Salvar'}
          </Button>
        </div>
      </Page.Header>

      <Page.Content className='px-6 pb-10 lg:px-8'>
        <div className='mx-auto w-full max-w-3xl rounded-xl border bg-card p-5 shadow-sm sm:p-8'>
          <div className='mb-6'>
            <h2 className='font-semibold text-lg'>Informações do cliente</h2>
            <p className='mt-1 text-muted-foreground text-sm'>
              Atualize os dados pessoais, contato e observações.
            </p>
          </div>
          <Form {...methods}>
            <form
              id='edit-client-form'
              className='flex flex-col gap-6'
              onSubmit={methods.handleSubmit(onSubmit)}
            >
              <AddClientDialogBody />
              {submitError && (
                <p role='alert' className='text-destructive text-sm'>
                  {submitError}
                </p>
              )}
            </form>
          </Form>
        </div>
      </Page.Content>
    </Page>
  )
}
