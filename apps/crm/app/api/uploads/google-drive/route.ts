import { auth } from '@sofiaflores/better-auth/auth'
import { createGoogleDriveUploadSession } from '@sofiaflores/storage'
import { headers } from 'next/headers'
import { NextResponse, type NextRequest } from 'next/server'

const maxImageSize = 10 * 1024 * 1024
const allowedImageTypes = new Set([
  'image/avif',
  'image/gif',
  'image/jpeg',
  'image/png',
  'image/webp',
])

export async function POST(request: NextRequest): Promise<NextResponse> {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) {
    return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 })
  }

  const body: unknown = await request.json().catch(() => null)
  if (
    typeof body !== 'object' ||
    body === null ||
    !('fileName' in body) ||
    !('mimeType' in body) ||
    !('size' in body) ||
    typeof body.fileName !== 'string' ||
    typeof body.mimeType !== 'string' ||
    typeof body.size !== 'number' ||
    !body.fileName.trim() ||
    !allowedImageTypes.has(body.mimeType) ||
    !Number.isInteger(body.size) ||
    body.size <= 0 ||
    body.size > maxImageSize
  ) {
    return NextResponse.json(
      { error: 'Envie uma imagem de até 10 MB.' },
      { status: 400 },
    )
  }

  try {
    const uploadUrl = await createGoogleDriveUploadSession({
      fileName: body.fileName.trim(),
      mimeType: body.mimeType,
      size: body.size,
    })

    return NextResponse.json({ uploadUrl })
  } catch {
    return NextResponse.json(
      { error: 'Não foi possível iniciar o envio da imagem.' },
      { status: 500 },
    )
  }
}
