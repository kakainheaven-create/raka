"""Backend tests for Shivay Construction API."""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://shivay-builds.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# Health
def test_root_ok(client):
    r = client.get(f"{API}/")
    assert r.status_code == 200
    data = r.json()
    assert data.get("status") == "ok"


# Lead create - valid
def test_create_lead_valid(client):
    payload = {
        "name": "TEST_Backend User",
        "phone": "+91 9876543210",
        "project_type": "CC Road Construction",
        "message": "TEST lead from pytest",
    }
    r = client.post(f"{API}/leads", json=payload)
    assert r.status_code == 200, r.text
    data = r.json()
    assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
    assert data["name"] == payload["name"]
    assert data["phone"] == payload["phone"]
    assert data["project_type"] == payload["project_type"]
    assert data["email_sent"] is False  # RESEND_API_KEY blank
    assert "created_at" in data


# Lead create - missing fields => 422
def test_create_lead_missing_fields(client):
    r = client.post(f"{API}/leads", json={"name": "OnlyName"})
    assert r.status_code == 422


# Lead create - short name => 422
def test_create_lead_short_name(client):
    r = client.post(f"{API}/leads", json={
        "name": "A",
        "phone": "9876543210",
        "project_type": "Other",
    })
    assert r.status_code == 422


# Lead list - desc sort, no _id
def test_list_leads(client):
    r = client.get(f"{API}/leads")
    assert r.status_code == 200
    leads = r.json()
    assert isinstance(leads, list)
    assert len(leads) >= 1
    for l in leads:
        assert "_id" not in l
        assert "id" in l and "created_at" in l
    # Verify desc order
    if len(leads) > 1:
        ts = [l["created_at"] for l in leads]
        assert ts == sorted(ts, reverse=True)
