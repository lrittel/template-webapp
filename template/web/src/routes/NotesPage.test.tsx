import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import type { NoteRead } from '@/generated/api'
import { NotesPage } from '@/routes/NotesPage'
import { renderWithQueryClient, stubFetch } from '@/test/utils'

test('adds and deletes a note', async () => {
  let notes: NoteRead[] = []
  stubFetch((method, path, init) => {
    if (method === 'POST') {
      const { text } = JSON.parse(String(init?.body)) as { text: string }
      const note = { id: '1', text, created_at: '2026-01-01T00:00:00Z' }
      notes = [note]
      return Response.json(note, { status: 201 })
    }
    if (method === 'DELETE') {
      notes = notes.filter((note) => !path.endsWith(`/${note.id}`))
      return new Response(null, { status: 204 })
    }
    return Response.json(notes)
  })
  renderWithQueryClient(<NotesPage />)
  expect(await screen.findByText('No notes yet.')).toBeInTheDocument()

  await userEvent.type(screen.getByLabelText('New note'), 'Hello{Enter}')
  expect(await screen.findByText('Hello')).toBeInTheDocument()

  await userEvent.click(screen.getByRole('button', { name: 'Delete Hello' }))
  expect(await screen.findByText('No notes yet.')).toBeInTheDocument()
})

test('shows errors', async () => {
  stubFetch(() => Response.json({ detail: 'Broken' }, { status: 500 }))
  renderWithQueryClient(<NotesPage />)
  expect(await screen.findByRole('alert')).toHaveTextContent('Broken')
})
