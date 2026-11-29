import type { Client } from '@sofiaflores/db'
import type { JSX } from 'react'

type EditClientProps = {
  client: Client
}

export default function EditClient({ client }: EditClientProps): JSX.Element {
  console.log(client)
  return <></>
}
