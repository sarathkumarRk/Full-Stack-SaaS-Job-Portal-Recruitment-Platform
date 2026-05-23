# tests/conftest.py

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from backend.app.main import app
from backend.app.database import Base, get_db
from backend.app.models.user import User
from backend.app.security import hash_password

SQLALCHEMY_DATABASE_URL = "sqlite:///./test.db"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"check_same_thread": False}
)

TestingSessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

Base.metadata.create_all(bind=engine)


def override_get_db():

    db = TestingSessionLocal()

    try:
        yield db
    finally:
        db.close()


app.dependency_overrides[get_db] = override_get_db

client = TestClient(app)


@pytest.fixture
def db():

    db = TestingSessionLocal()

    try:
        yield db
    finally:
        db.close()


@pytest.fixture
def company_token(db):

    company = User(
        name="Company User",
        email="company@test.com",
        password=hash_password("password123"),
        role="company"
    )

    db.add(company)
    db.commit()
    db.refresh(company)

    response = client.post(
        "/auth/login",
        data={
            "username": "company@test.com",
            "password": "password123"
        }
    )

    token = response.json()["access_token"]

    return token


@pytest.fixture
def candidate_token(db):

    candidate = User(
        name="Candidate User",
        email="candidate@test.com",
        password=hash_password("password123"),
        role="candidate"
    )

    db.add(candidate)
    db.commit()
    db.refresh(candidate)

    response = client.post(
        "/auth/login",
        data={
            "username": "candidate@test.com",
            "password": "password123"
        }
    )

    token = response.json()["access_token"]

    return token