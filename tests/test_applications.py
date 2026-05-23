# tests/test_applications.py

from fastapi.testclient import TestClient
from backend.app.main import app

client = TestClient(app)


def test_apply_job(company_token, candidate_token):

    job_response = client.post(
        "/jobs/",
        json={
            "title": "Python Developer",
            "description": "FastAPI",
            "location": "Remote",
            "salary": 70000
        },
        headers={
            "Authorization": f"Bearer {company_token}"
        }
    )

    job_id = job_response.json()["id"]

    response = client.post(
        f"/applications/apply/{job_id}",
        headers={
            "Authorization": f"Bearer {candidate_token}"
        }
    )

    assert response.status_code == 201


def test_duplicate_application(company_token, candidate_token):

    job_response = client.post(
        "/jobs/",
        json={
            "title": "Django Developer",
            "description": "Backend",
            "location": "Chennai",
            "salary": 55000
        },
        headers={
            "Authorization": f"Bearer {company_token}"
        }
    )

    job_id = job_response.json()["id"]

    client.post(
        f"/applications/apply/{job_id}",
        headers={
            "Authorization": f"Bearer {candidate_token}"
        }
    )

    response = client.post(
        f"/applications/apply/{job_id}",
        headers={
            "Authorization": f"Bearer {candidate_token}"
        }
    )

    assert response.status_code == 400