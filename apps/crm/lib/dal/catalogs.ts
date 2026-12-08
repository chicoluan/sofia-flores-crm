import { getCatalogs } from '@sofiaflores/db/queries/catalogs/getCatalogs'
import { verifySession } from './authentication'

export async function fetchAllCatalogs() {
  await verifySession()

  return getCatalogs()
}
