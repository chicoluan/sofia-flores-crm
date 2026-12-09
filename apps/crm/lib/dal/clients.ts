import { getClients } from '@sofiaflores/db/queries/clients/getClients'
import { verifySession } from './authentication'
import { getClient } from '@sofiaflores/db/queries/clients/getClient'

export async function fetchAllClients() {
  await verifySession()

  return getClients()
}

export async function fetchClient(clientId: string) {
  await verifySession()
  return getClient(clientId)
}
