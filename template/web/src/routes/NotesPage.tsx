import { useQueryClient } from '@tanstack/react-query'
import { Trash2 } from 'lucide-react'
import { type FormEvent, useState } from 'react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { getListNotesQueryKey, useCreateNote, useDeleteNote, useListNotes } from '@/generated/api'

/** Example page for the notes resource, to copy or delete. */
export function NotesPage() {
  const queryClient = useQueryClient()
  const [text, setText] = useState('')

  const refresh = () => queryClient.invalidateQueries({ queryKey: getListNotesQueryKey() })
  const notes = useListNotes()
  const createNote = useCreateNote({ mutation: { onSuccess: refresh } })
  const deleteNote = useDeleteNote({ mutation: { onSuccess: refresh } })
  const error = notes.error ?? createNote.error ?? deleteNote.error

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    createNote.mutate({ data: { text: text.trim() } }, { onSuccess: () => setText('') })
  }

  return (
    <>
      <h1 className="mb-4 text-2xl font-semibold">Notes</h1>
      <form className="mb-4 flex gap-2" onSubmit={handleSubmit}>
        <Input
          aria-label="New note"
          placeholder="Write a note"
          maxLength={1000}
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <Button type="submit" disabled={text.trim() === '' || createNote.isPending}>
          Add
        </Button>
      </form>
      {error && (
        <p role="alert" className="mb-4 text-destructive">
          {error.message}
        </p>
      )}
      {notes.isPending && <p className="text-muted-foreground">Loading…</p>}
      {notes.data?.length === 0 && <p className="text-muted-foreground">No notes yet.</p>}
      <ul className="divide-y">
        {notes.data?.map((note) => (
          <li key={note.id} className="flex items-center justify-between gap-2 py-2">
            <span className="min-w-0 break-words">{note.text}</span>
            <Button
              variant="ghost"
              size="icon"
              aria-label={`Delete ${note.text}`}
              onClick={() => deleteNote.mutate({ noteId: note.id })}
            >
              <Trash2 />
            </Button>
          </li>
        ))}
      </ul>
    </>
  )
}
