"""The status endpoint."""

from typing import Literal

from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/status", tags=["status"])


class Status(BaseModel):
    """The state of the API."""

    status: Literal["ok"] = "ok"


@router.get("")
def get_status() -> Status:
    """Confirm that the API is reachable."""
    return Status()
