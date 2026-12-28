"""CRUD endpoints for notes, an example to copy or delete."""

import uuid
from collections.abc import Sequence

from fastapi import APIRouter, HTTPException, status
from sqlmodel import col, select

from ...models import Note, NoteCreate, NoteRead
from ..deps import SessionDep

router = APIRouter(prefix="/notes", tags=["notes"])


@router.get("", response_model=list[NoteRead])
def list_notes(session: SessionDep) -> Sequence[Note]:
    """List all notes, newest first."""
    return session.exec(select(Note).order_by(col(Note.created_at).desc())).all()


@router.post("", response_model=NoteRead, status_code=status.HTTP_201_CREATED)
def create_note(body: NoteCreate, session: SessionDep) -> Note:
    """Create a note."""
    note = Note.model_validate(body)
    session.add(note)
    session.commit()
    session.refresh(note)
    return note


@router.delete("/{note_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_note(note_id: uuid.UUID, session: SessionDep) -> None:
    """Delete a note."""
    note = session.get(Note, note_id)
    if note is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, detail="Note not found")
    session.delete(note)
    session.commit()
