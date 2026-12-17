import { auth } from '@sofiaflores/better-auth/auth'
import { ClientFormSchema } from '@sofiaflores/db/schemas/clients/ClientFormSchema'
import { updateClient } from '@sofiaflores/db/queries/clients/updateClient'
import { headers } from 'next/headers'
import { type NextRequest, NextResponse } from 'next/server'

type ClientRouteParams = {
  params: Promise<{ clientId: string }>
}

export async function PUT(request: NextRequest, { params }: ClientRouteParams) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    })
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { clientId } = await params
    const validation = ClientFormSchema.safeParse(await request.json())
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid client data', issues: validation.error },
        { status: 400 },
      )
    }

    const result = await updateClient(clientId, validation.data)

    if (result.count === 0) {
      return NextResponse.json({ error: 'Client not found' }, { status: 404 })
    }

    return NextResponse.json({ message: 'Client updated successfully' })
  } catch (error) {
    console.error('[PUT /api/clients/:clientId]', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 },
    )
  }
}
