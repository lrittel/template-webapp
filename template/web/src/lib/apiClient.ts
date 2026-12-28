/** The backend answered with an error status. */
export class ApiError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

/**
 * The error type of the generated hooks. orval passes the response body's type, but
 * failed requests are thrown as `ApiError` or, without a response, as `TypeError`.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export type ErrorType<_Body> = Error

/** Read the message from FastAPI's `{ detail }`, which is a string or a list of field errors. */
async function errorMessage(response: Response): Promise<string> {
  const body: unknown = await response.json().catch(() => null)
  const detail = body && typeof body === 'object' && 'detail' in body ? body.detail : null
  if (typeof detail === 'string') return detail
  if (Array.isArray(detail)) return detail.map((d: { msg: string }) => d.msg).join('; ')
  return `Request failed with status ${response.status}`
}

/** The `fetch` that the generated client uses, see orval.config.ts. */
export async function apiFetch<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, init)
  if (!response.ok) throw new ApiError(response.status, await errorMessage(response))
  if (response.status === 204) return undefined as T
  return (await response.json()) as T
}
