from alembic import command
from alembic.config import Config


def test_migrations_match_the_models(alembic_config: Config) -> None:
    command.upgrade(alembic_config, "head")
    # Raises if autogenerate would create a new migration.
    command.check(alembic_config)


def test_migrations_can_be_reverted(alembic_config: Config) -> None:
    command.upgrade(alembic_config, "head")
    command.downgrade(alembic_config, "base")
