# tests/test_auth.py

from fastapi.testclient import TestClient
from backend.app.main import app

client = TestClient(app)


def test_register_user():

    response = client.post(
        "/auth/register",
        json={
            "name": "Sarath",
            "email": "sarath@test.com",
            "password": "password123",
            "role": "candidate"
        }
    )

    assert response.status_code == 201


def test_login_user():

    response = client.post(
        "/auth/login",
        data={
            "username": "sarath@test.com",
            "password": "password123"
        }
    )

    assert response.status_code == 200
    assert "access_token" in response.json()


def test_invalid_login():

    response = client.post(
        "/auth/login",
        data={
            "username": "wrong@test.com",
            "password": "wrongpass"
        }
    )

    assert response.status_code == 401