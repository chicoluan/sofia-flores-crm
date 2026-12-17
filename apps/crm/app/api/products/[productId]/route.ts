import { auth } from '@sofiaflores/better-auth/auth'
import { deleteProduct } from '@sofiaflores/db/queries/products/deleteProduct'
import { headers } from 'next/headers'
import { NextResponse, type NextRequest } from 'next/server'

type ProductRouteProps = {
  params: Promise<{ productId: string }>
}

export async function DELETE(
  _request: NextRequest,
  { params }: ProductRouteProps,
): Promise<NextResponse> {
  const session = await auth.api.getSession({
    headers: await headers(),
  })
  if (!session) {
    return NextResponse.json({ error: 'Não Autorizado.' }, { status: 401 })
  }

  const { productId } = await params

  try {
    await deleteProduct(productId)

    return NextResponse.json(
      {
        message: 'Produto excluído com sucesso',
      },
      {
        status: 200,
      },
    )
  } catch (error) {
    console.error('[DELETE /api/products/[id]]', error)
    return NextResponse.json(
      {
        error: 'Não foi possível deletar o produto.',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      {
        status: 500,
      },
    )
  }
}
