import { getCachedPayload } from '@/lib/payload'

export const GET = async (request: Request) => {
  await getCachedPayload()

  return Response.json({
    message: 'This is an example of a custom route.',
  })
}
