import { auth } from '@sofiaflores/better-auth/auth'
import { addCatalog } from '@sofiaflores/db/queries/catalogs/addCatalog'
import { CatalogSchema } from '@sofiaflores/db/schemas/catalog/CatalogSchema'
import { headers } from 'next/headers'
import { NextResponse, type NextRequest } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    // GET SESSION
    const session = await auth.api.getSession({
      headers: await headers(),
    })

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // DATA
    const body = await request.json()

    // VALIDATION
    const validation = CatalogSchema.safeParse(body)

    if (!validation.success) {
      return NextResponse.json(
        {
          error: 'Invalid catalog data',
          issues: validation.error,
        },
        { status: 400 },
      )
    }

    // QUERY
    const catalog = await addCatalog(validation.data)

    // RESPONSE
    return NextResponse.json(
      {
        message: 'Catalog created successfully',
        catalog,
      },
      { status: 201 },
    )
  } catch {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 },
    )
  }
}
