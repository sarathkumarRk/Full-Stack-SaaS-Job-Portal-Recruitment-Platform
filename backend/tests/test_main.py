from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


# =========================
# HOME TEST
# =========================

def test_home():

    response = client.get("/")

    assert response.status_code == 200

    assert response.json() == {
        "message": "Job Portal API Running Successfully"
    }


# =========================
# REGISTER TESTS
# =========================

def test_register_candidate():

    response = client.post(
        "/auth/register",
        json={
            "email": "candidate@test.com",
            "password": "123456",
            "role": "candidate"
        }
    )

    assert response.status_code in [200, 400]


def test_register_company_admin():

    response = client.post(
        "/auth/register",
        json={
            "email": "company@test.com",
            "password": "123456",
            "role": "company_admin"
        }
    )

    assert response.status_code in [200, 400]


def test_register_admin():

    response = client.post(
        "/auth/register",
        json={
            "email": "admin@test.com",
            "password": "123456",
            "role": "admin"
        }
    )

    assert response.status_code in [200, 400]


def test_invalid_role_register():

    response = client.post(
        "/auth/register",
        json={
            "email": "wrong@test.com",
            "password": "123456",
            "role": "wrong_role"
        }
    )

    assert response.status_code == 400


def test_duplicate_register():

    client.post(
        "/auth/register",
        json={
            "email": "duplicate@test.com",
            "password": "123456",
            "role": "candidate"
        }
    )

    response = client.post(
        "/auth/register",
        json={
            "email": "duplicate@test.com",
            "password": "123456",
            "role": "candidate"
        }
    )

    assert response.status_code == 400


# =========================
# LOGIN TESTS
# =========================

def test_login_candidate():

    response = client.post(
        "/auth/login",
        json={
            "email": "candidate@test.com",
            "password": "123456"
        }
    )

    assert response.status_code == 200

    data = response.json()

    assert "access_token" in data


def test_invalid_login():

    response = client.post(
        "/auth/login",
        json={
            "email": "wrong@test.com",
            "password": "wrong"
        }
    )

    assert response.status_code == 400


# =========================
# JOB TESTS
# =========================

def test_get_jobs():

    response = client.get("/jobs/")

    assert response.status_code == 200


def test_search_jobs():

    response = client.get(
        "/jobs/?keyword=Frontend"
    )

    assert response.status_code == 200


def test_filter_jobs_location():

    response = client.get(
        "/jobs/?location=Chennai"
    )

    assert response.status_code == 200


def test_filter_jobs_salary():

    response = client.get(
        "/jobs/?salary=5"
    )

    assert response.status_code == 200


def test_pagination_jobs():

    response = client.get(
        "/jobs/?page=1&limit=5"
    )

    assert response.status_code == 200


# =========================
# PROFILE TESTS
# =========================

def test_get_candidate_profile_unauthorized():

    response = client.get(
        "/candidate/profile"
    )

    assert response.status_code in [401, 403]


# =========================
# APPLICATION TESTS
# =========================

def test_my_applications_unauthorized():

    response = client.get(
        "/applications/my-applications"
    )

    assert response.status_code in [401, 403]


# =========================
# DASHBOARD TESTS
# =========================

def test_candidate_dashboard_unauthorized():

    response = client.get(
        "/dashboard/candidate"
    )

    assert response.status_code in [401, 403]


def test_company_dashboard_unauthorized():

    response = client.get(
        "/dashboard/company"
    )

    assert response.status_code in [401, 403]


# =========================
# ADMIN TESTS
# =========================

def test_admin_users_unauthorized():

    response = client.get(
        "/admin/users"
    )

    assert response.status_code in [401, 403]


def test_admin_jobs_unauthorized():

    response = client.get(
        "/admin/jobs"
    )

    assert response.status_code in [401, 403]


def test_admin_companies_unauthorized():

    response = client.get(
        "/admin/companies"
    )

    assert response.status_code in [401, 403]


# =========================
# INVALID ROUTE TEST
# =========================

def test_invalid_route():

    response = client.get(
        "/invalid-route"
    )

    assert response.status_code == 404