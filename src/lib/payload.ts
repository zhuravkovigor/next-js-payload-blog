import config from '@payload-config'
import type { Payload } from 'payload'
import { getPayload } from 'payload'

declare global {
  // eslint-disable-next-line no-var
  var __payload: Promise<Payload> | undefined
}

export async function getCachedPayload(): Promise<Payload> {
  if (!globalThis.__payload) {
    globalThis.__payload = (async () => {
      const resolvedConfig = await config
      return getPayload({ config: resolvedConfig })
    })()
  }

  return globalThis.__payload
}
