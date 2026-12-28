"""The note model, an example to copy or delete."""

import uuid
from datetime import UTC, datetime
from typing import Annotated

from pydantic import AfterValidator
from sqlalchemy import DateTime
from sqlmodel import Field, SQLModel


def _as_utc(value: datetime) -> datetime:
    """Restore the timezone, which SQLite doesn't store."""
    return value.replace(tzinfo=UTC) if value.tzinfo is None else value


class NoteCreate(SQLModel):
    """The fields that a client sets."""

    text: str = Field(min_length=1, max_length=1000)


class Note(NoteCreate, table=True):
    """The database table."""

    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    created_at: datetime = Field(
        default_factory=lambda: datetime.now(UTC),
        sa_type=DateTime(timezone=True),
    )


class NoteRead(NoteCreate):
    """The fields that the API returns."""

    id: uuid.UUID
    created_at: Annotated[datetime, AfterValidator(_as_utc)]
