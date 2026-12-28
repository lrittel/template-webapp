"""FastAPI dependencies.

The settings are loaded on first use instead of at import time, so the tests
and the OpenAPI export can import the app without any configuration.
"""

from collections.abc import Iterator
from functools import lru_cache
from typing import Annotated

from fastapi import Depends
from sqlalchemy import Engine
from sqlmodel import Session, create_engine

from ..config import Settings


@lru_cache
def get_engine() -> Engine:
    """Return the database engine, created once."""
    return create_engine(Settings().database_url)


def get_session() -> Iterator[Session]:
    """Provide a database session for the duration of a request."""
    with Session(get_engine()) as session:
        yield session


SessionDep = Annotated[Session, Depends(get_session)]
