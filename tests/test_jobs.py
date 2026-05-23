# tests/test_jobs.py

from fastapi.testclient import TestClient
from backend.app.main import app

client = TestClient(app)


def test_create_job(company_token):

    response = client.post(
        "/jobs/",
        json={
            "title": "Frontend Developer",
            "description": "React Developer",
            "location": "Chennai",
            "salary": 50000
        },
        headers={
            "Authorization": f"Bearer {company_token}"
        }
    )

    assert response.status_code == 201


def test_candidate_cannot_create_job(candidate_token):

    response = client.post(
        "/jobs/",
        json={
            "title": "Backend Developer",
            "description": "Python Developer",
            "location": "Remote",
            "salary": 60000
        },
        headers={
            "Authorization": f"Bearer {candidate_token}"
        }
    )

    assert response.status_code == 403


def test_get_jobs():

    response = client.get("/jobs/")

    assert response.status_code == 200


def test_search_jobs():

    response = client.get("/jobs/?search=frontend")

    assert response.status_code == 200