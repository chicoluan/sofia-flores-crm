import { prisma } from '../../client'

export async function getClient(clientId: string) {
  return await prisma.client.findFirst({
    where: {
      id: clientId,
    },
  })
}
