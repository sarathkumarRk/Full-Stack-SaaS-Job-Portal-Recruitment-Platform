from fastapi import (
    APIRouter,
    Depends,
    HTTPException
)

from sqlalchemy.orm import Session

from app.dependencies import (
    get_db,
    require_admin
)

from app.models.user import User
from app.models.company import Company
from app.models.job import Job


router = APIRouter(
    prefix="/admin",
    tags=["Admin"]
)


# GET ALL COMPANIES

@router.get("/companies")
def get_all_companies(
    db: Session = Depends(get_db),
    current_user=Depends(require_admin)
):

    companies = db.query(Company).all()

    result = []

    for company in companies:

        jobs_count = db.query(Job).filter(
            Job.company_id == company.id
        ).count()

        result.append({

            "id":
                company.id,

            "name":
                company.name,

            "owner_id":
                company.owner_id,

            "jobs_count":
                jobs_count,

            "employees_count":
                0
        })

    return result


# GET ALL JOBS

@router.get("/jobs")
def get_all_jobs(
    db: Session = Depends(get_db),
    current_user=Depends(require_admin)
):

    jobs = db.query(Job).all()

    return jobs


# TOGGLE JOB STATUS

@router.put("/jobs/{job_id}/toggle")
def toggle_job_status(
    job_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(require_admin)
):

    job = db.query(Job).filter(
        Job.id == job_id
    ).first()

    if not job:

        raise HTTPException(
            status_code=404,
            detail="Job not found"
        )

    job.is_active = not job.is_active

    db.commit()

    return {

        "message":
            "Job status updated",

        "is_active":
            job.is_active
    }


# GET ALL USERS

@router.get("/users")
def get_all_users(
    db: Session = Depends(get_db),
    current_user=Depends(require_admin)
):

    users = db.query(User).all()

    return users