import { prisma } from '../../client'

export async function getCatalog(slug: string) {
  return await prisma.catalog.findFirst({
    where: {
      slug,
    },
  })
}
