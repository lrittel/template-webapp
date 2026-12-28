import uuid
from datetime import datetime

from fastapi.testclient import TestClient


def test_create_list_and_delete(client: TestClient) -> None:
    created = client.post("/api/v1/notes", json={"text": "Hello"})
    assert created.status_code == 201
    note = created.json()
    assert note["text"] == "Hello"
    assert datetime.fromisoformat(note["created_at"]).tzinfo is not None
    assert [n["id"] for n in client.get("/api/v1/notes").json()] == [note["id"]]

    assert client.delete(f"/api/v1/notes/{note['id']}").status_code == 204
    assert client.get("/api/v1/notes").json() == []


def test_create_rejects_an_empty_text(client: TestClient) -> None:
    assert client.post("/api/v1/notes", json={"text": ""}).status_code == 422


def test_delete_unknown_note(client: TestClient) -> None:
    assert client.delete(f"/api/v1/notes/{uuid.uuid4()}").status_code == 404
