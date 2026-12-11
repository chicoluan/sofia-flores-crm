import 'server-only'
import { getGoogleDriveAuth } from './client.js'

type CreateUploadSessionInput = {
  fileName: string
  mimeType: string
  size: number
}

const driveUploadUrl =
  'https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id,name,mimeType,size,webViewLink'

export async function createGoogleDriveUploadSession({
  fileName,
  mimeType,
  size,
}: CreateUploadSessionInput): Promise<string> {
  const auth = getGoogleDriveAuth()
  const { token } = await auth.getAccessToken()

  if (!token) {
    throw new Error('Google Drive did not return an access token')
  }

  const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID
  const response = await fetch(driveUploadUrl, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json; charset=UTF-8',
      'X-Upload-Content-Type': mimeType,
      'X-Upload-Content-Length': String(size),
    },
    body: JSON.stringify({
      name: fileName,
      mimeType,
      ...(folderId ? { parents: [folderId] } : {}),
    }),
  })

  if (!response.ok) {
    throw new Error(`Google Drive upload session failed: ${response.status}`)
  }

  const uploadUrl = response.headers.get('Location')
  if (!uploadUrl) {
    throw new Error('Google Drive did not return an upload session URL')
  }

  return uploadUrl
}
