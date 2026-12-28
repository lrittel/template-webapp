import { screen } from '@testing-library/react'

import { StatusPage } from '@/routes/StatusPage'
import { renderWithQueryClient, stubFetch } from '@/test/utils'

test('reports a reachable backend', async () => {
  stubFetch(() => Response.json({ status: 'ok' }))
  renderWithQueryClient(<StatusPage />)
  expect(await screen.findByText('The backend is reachable.')).toBeInTheDocument()
})

test('shows errors', async () => {
  stubFetch(() => Response.json({ detail: 'Broken' }, { status: 500 }))
  renderWithQueryClient(<StatusPage />)
  expect(await screen.findByRole('alert')).toHaveTextContent('Broken')
})
