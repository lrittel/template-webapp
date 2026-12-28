import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render } from '@testing-library/react'
import type { ReactNode } from 'react'

/** Render with a fresh query cache and without retries. */
export function renderWithQueryClient(ui: ReactNode) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>)
}

/** Replace `fetch`, the only part of the app that tests should fake. */
export function stubFetch(handler: (method: string, path: string, init?: RequestInit) => Response) {
  const mock = vi.fn(async (path: string, init?: RequestInit) =>
    handler(init?.method ?? 'GET', path, init),
  )
  vi.stubGlobal('fetch', mock)
  return mock
}
