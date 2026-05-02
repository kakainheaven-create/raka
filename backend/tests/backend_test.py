"""Backend tests for Shivay Construction API (iter 2 expanded).

Covers all 5 resource endpoints:
- /api/leads
- /api/careers
- /api/rental-inquiries
- /api/real-estate-inquiries
- /api/quotations
"""
import os
import pytest
import requests

BASE_URL = os.environ["REACT_APP_BACKEND_URL"].rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Health ----------
def test_root_ok(client):
    r = client.get(f"{API}/")
    assert r.status_code == 200
    assert r.json().get("status") == "ok"


# ---------- Leads ----------
def test_create_lead_valid(client):
    payload = {
        "name": "TEST_Lead User",
        "phone": "+91 9876543210",
        "project_type": "CC Road Construction",
        "message": "TEST lead from pytest",
    }
    r = client.post(f"{API}/leads", json=payload)
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["name"] == payload["name"]
    assert data["email_sent"] is False
    assert "id" in data and "created_at" in data


def test_create_lead_missing_fields(client):
    r = client.post(f"{API}/leads", json={"name": "OnlyName"})
    assert r.status_code == 422


def test_create_lead_short_name(client):
    r = client.post(f"{API}/leads", json={"name": "A", "phone": "9876543210", "project_type": "Other"})
    assert r.status_code == 422


def test_list_leads(client):
    r = client.get(f"{API}/leads")
    assert r.status_code == 200
    leads = r.json()
    assert isinstance(leads, list) and len(leads) >= 1
    for l in leads:
        assert "_id" not in l
    if len(leads) > 1:
        ts = [l["created_at"] for l in leads]
        assert ts == sorted(ts, reverse=True)


# ---------- Careers ----------
def test_create_career_valid(client):
    payload = {"name": "TEST_Career User", "phone": "9876543210", "role": "Site Engineer", "experience": "3 years"}
    r = client.post(f"{API}/careers", json=payload)
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["name"] == payload["name"]
    assert data["role"] == "Site Engineer"
    assert data["email_sent"] is False
    assert "id" in data


def test_create_career_missing_required(client):
    # missing role
    r = client.post(f"{API}/careers", json={"name": "TEST_NoRole", "phone": "9876543210"})
    assert r.status_code == 422


def test_list_careers(client):
    r = client.get(f"{API}/careers")
    assert r.status_code == 200
    items = r.json()
    assert isinstance(items, list)
    for it in items:
        assert "_id" not in it
    if len(items) > 1:
        ts = [it["created_at"] for it in items]
        assert ts == sorted(ts, reverse=True)


# ---------- Rental Inquiries ----------
def test_create_rental_valid(client):
    payload = {"name": "TEST_Rental User", "phone": "9876543210", "machine": "JCB 3DX", "duration": "5 days", "location": "Chhindwara"}
    r = client.post(f"{API}/rental-inquiries", json=payload)
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["machine"] == "JCB 3DX"
    assert data["email_sent"] is False


def test_create_rental_missing_required(client):
    r = client.post(f"{API}/rental-inquiries", json={"name": "TEST_NoMachine", "phone": "9876543210"})
    assert r.status_code == 422


def test_list_rentals(client):
    r = client.get(f"{API}/rental-inquiries")
    assert r.status_code == 200
    items = r.json()
    assert isinstance(items, list)
    for it in items:
        assert "_id" not in it
    if len(items) > 1:
        ts = [it["created_at"] for it in items]
        assert ts == sorted(ts, reverse=True)


# ---------- Real Estate Inquiries ----------
def test_create_real_estate_valid(client):
    payload = {"name": "TEST_RE User", "phone": "9876543210", "interest": "2BHK Flat", "budget": "30L", "location": "Chhindwara"}
    r = client.post(f"{API}/real-estate-inquiries", json=payload)
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["interest"] == "2BHK Flat"
    assert data["email_sent"] is False


def test_create_real_estate_missing_required(client):
    r = client.post(f"{API}/real-estate-inquiries", json={"name": "TEST_NoInterest", "phone": "9876543210"})
    assert r.status_code == 422


def test_list_real_estate(client):
    r = client.get(f"{API}/real-estate-inquiries")
    assert r.status_code == 200
    items = r.json()
    assert isinstance(items, list)
    for it in items:
        assert "_id" not in it
    if len(items) > 1:
        ts = [it["created_at"] for it in items]
        assert ts == sorted(ts, reverse=True)


# ---------- Quotations ----------
def test_create_quotation_valid(client):
    payload = {"name": "TEST_Quote User", "phone": "9876543210", "project_type": "CC Road", "budget": "5L", "location": "Chhindwara"}
    r = client.post(f"{API}/quotations", json=payload)
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["project_type"] == "CC Road"
    assert data["email_sent"] is False


def test_create_quotation_missing_required(client):
    r = client.post(f"{API}/quotations", json={"name": "TEST_NoType", "phone": "9876543210"})
    assert r.status_code == 422


def test_list_quotations(client):
    r = client.get(f"{API}/quotations")
    assert r.status_code == 200
    items = r.json()
    assert isinstance(items, list)
    for it in items:
        assert "_id" not in it
    if len(items) > 1:
        ts = [it["created_at"] for it in items]
        assert ts == sorted(ts, reverse=True)
