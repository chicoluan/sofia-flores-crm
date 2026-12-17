import { auth } from '@sofiaflores/better-auth/auth'
import { addProduct } from '@sofiaflores/db/queries/products/addProduct'
import { ProductSchema } from '@sofiaflores/db/schemas/product/ProductSchema'
import { headers } from 'next/headers'
import { NextResponse, type NextRequest } from 'next/server'

export async function POST(request: NextRequest): Promise<NextResponse> {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) {
    return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 })
  }

  const body = await request.json()

  const validation = ProductSchema.safeParse(body)
  if (!validation.success) {
    return NextResponse.json(
      { error: 'Dados do produto inválidos.', issues: validation.error.issues },
      { status: 400 },
    )
  }

  try {
    const product = await addProduct(validation.data)

    console.log(product)

    return NextResponse.json({ product }, { status: 201 })
  } catch (error) {
    console.error('[POST /api/products]', error)
    return NextResponse.json(
      {
        error: 'Não foi possível cadastrar o produto.',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 },
    )
  }
}
