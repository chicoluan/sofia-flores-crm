import { getCatalogs } from '@sofiaflores/db/queries/catalogs/getCatalogs'
import { verifySession } from './authentication'
import { getCatalog } from '@sofiaflores/db/queries/catalogs/getCatalog'

export async function fetchAllCatalogs() {
  await verifySession()

  return getCatalogs()
}

export async function fetchCatalog(slug: string) {
  await verifySession()
  return getCatalog(slug)
}
