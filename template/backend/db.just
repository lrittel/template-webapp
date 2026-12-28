# Apply all migrations.
[group('db')]
db-upgrade:
    uv run alembic upgrade head

# Revert the latest migration.
[group('db')]
db-downgrade:
    uv run alembic downgrade -1

# Create a migration from the model changes. Review it before committing.
[group('db')]
[positional-arguments]
make-migration MESSAGE:
    uv run alembic revision --autogenerate -m "$1"

# Show the migration history.
[group('db')]
db-history:
    uv run alembic history
