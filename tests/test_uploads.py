# tests/test_uploads.py

from fastapi.testclient import TestClient
from backend.app.main import app

client = TestClient(app)


def test_resume_upload(candidate_token):

    with open("resume.pdf", "rb") as file:

        response = client.post(
            "/upload/resume",
            files={
                "file": (
                    "resume.pdf",
                    file,
                    "application/pdf"
                )
            },
            headers={
                "Authorization": f"Bearer {candidate_token}"
            }
        )

    assert response.status_code == 200


def test_invalid_file_upload(candidate_token):

    with open("virus.exe", "rb") as file:

        response = client.post(
            "/upload/resume",
            files={
                "file": (
                    "virus.exe",
                    file,
                    "application/octet-stream"
                )
            },
            headers={
                "Authorization": f"Bearer {candidate_token}"
            }
        )

    assert response.status_code == 400