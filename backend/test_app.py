from unittest.mock import AsyncMock
from fastapi.testclient import TestClient
import app

def test_health(monkeypatch):
    monkeypatch.setattr(app, "read_rpc", AsyncMock(side_effect=[31611, 100]))
    response = TestClient(app.app).get("/api/health")
    assert response.status_code == 200
    assert response.json()["block_number"] == 100

def test_wrong_network(monkeypatch):
    monkeypatch.setattr(app, "read_rpc", AsyncMock(return_value=31612))
    assert TestClient(app.app).get("/api/health").status_code == 503