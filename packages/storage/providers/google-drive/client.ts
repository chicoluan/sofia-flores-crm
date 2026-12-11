import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { google } from 'googleapis'

const storageEnvCandidates = [
  resolve(process.cwd(), 'packages/storage/.env'),
  resolve(process.cwd(), '../../packages/storage/.env'),
]

for (const envPath of storageEnvCandidates) {
  if (existsSync(envPath)) {
    process.loadEnvFile(envPath)
    break
  }
}

const {
  GOOGLE_DRIVE_CLIENT_ID,
  GOOGLE_DRIVE_CLIENT_SECRET,
  GOOGLE_DRIVE_REDIRECT_URI,
  GOOGLE_DRIVE_REFRESH_TOKEN,
} = process.env

function validateGoogleDriveConfig(): void {
  const missing = [
    !GOOGLE_DRIVE_CLIENT_ID && 'GOOGLE_DRIVE_CLIENT_ID',
    !GOOGLE_DRIVE_CLIENT_SECRET && 'GOOGLE_DRIVE_CLIENT_SECRET',
    !GOOGLE_DRIVE_REDIRECT_URI && 'GOOGLE_DRIVE_REDIRECT_URI',
    !GOOGLE_DRIVE_REFRESH_TOKEN && 'GOOGLE_DRIVE_REFRESH_TOKEN',
  ].filter(Boolean)

  if (missing.length > 0) {
    throw new Error(`Missing Google Drive configuration: ${missing.join(', ')}`)
  }
}

export function getGoogleDriveAuth() {
  validateGoogleDriveConfig()

  const auth = new google.auth.OAuth2(
    GOOGLE_DRIVE_CLIENT_ID,
    GOOGLE_DRIVE_CLIENT_SECRET,
    GOOGLE_DRIVE_REDIRECT_URI,
  )

  auth.setCredentials({
    refresh_token: GOOGLE_DRIVE_REFRESH_TOKEN,
  })

  return auth
}

export function getGoogleDrive() {
  return google.drive({
    version: 'v3',
    auth: getGoogleDriveAuth(),
  })
}
