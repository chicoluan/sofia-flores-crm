import { getStockFlowers } from '@sofiaflores/db/queries/stock/flowers/getFlowers'
import { verifySession } from './authentication'

export default async function fetchAllStockFlowers() {
  await verifySession()

  return getStockFlowers()
}
