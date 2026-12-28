import { apiFetch } from '@/lib/apiClient'
import { stubFetch } from '@/test/utils'

test('returns the response body', async () => {
  stubFetch(() => Response.json({ status: 'ok' }))
  await expect(apiFetch('/api/v1/status')).resolves.toEqual({ status: 'ok' })
})

test('throws the message and status of an error', async () => {
  stubFetch(() => Response.json({ detail: [{ msg: 'Too short' }] }, { status: 422 }))
  await expect(apiFetch('/api/v1/status')).rejects.toMatchObject({
    message: 'Too short',
    status: 422,
  })
})
