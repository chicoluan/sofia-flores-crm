import { getProducts } from '@sofiaflores/db/queries/products/getProducts'
import { verifySession } from './authentication'

export async function fetchAllProducts() {
  await verifySession()

  return getProducts()
}
