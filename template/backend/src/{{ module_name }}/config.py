"""Application configuration, read from environment variables."""

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    """The configuration. `database_url` is read from `DATABASE_URL` and so on."""

    database_url: str = "sqlite:///./app.db"
