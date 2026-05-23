from fastapi import (
    APIRouter,
    Depends,
    HTTPException
)

from sqlalchemy.orm import Session
from sqlalchemy import desc

from app.dependencies import (
    get_db,
    require_company_admin,
    get_current_user
)

from app.models.company import Company
from app.models.job import Job
from app.models.saved_job import SavedJob
from app.models.application import Application

from app.schemas.job import JobCreate


router = APIRouter(
    prefix="/jobs",
    tags=["Jobs"]
)


# CREATE JOB

@router.post("/create")
def create_job(
    data: JobCreate,
    db: Session = Depends(get_db),
    current_user=Depends(require_company_admin)
):

    company = db.query(Company).filter(
        Company.owner_id == current_user.id
    ).first()

    if not company:

        raise HTTPException(
            status_code=404,
            detail="Company not found"
        )

    job = Job(
        company_id=company.id,
        title=data.title,
        description=data.description,
        location=data.location,
        salary_range=data.salary_range
    )

    db.add(job)

    db.commit()

    db.refresh(job)

    return {
        "message": "Job created successfully",
        "job_id": job.id
    }


# GET ALL JOBS
# SEARCH + FILTER + PAGINATION + SORTING

@router.get("/")
def get_all_jobs(
    keyword: str = "",
    location: str = "",
    salary: str = "",
    skip: int = 0,
    limit: int = 10,
    sort: str = "latest",
    db: Session = Depends(get_db)
):

    query = db.query(Job).filter(
        Job.is_active == True
    )

    # SEARCH FILTERS

    if keyword:

        query = query.filter(
            Job.title.contains(keyword)
        )

    if location:

        query = query.filter(
            Job.location.contains(location)
        )

    if salary:

        query = query.filter(
            Job.salary_range.contains(salary)
        )

    # SORTING

    if sort == "latest":

        query = query.order_by(
            desc(Job.id)
        )

    elif sort == "oldest":

        query = query.order_by(
            Job.id
        )

    # PAGINATION

    jobs = query.offset(skip).limit(limit).all()

    jobs_data = []

    for job in jobs:

        applications_count = db.query(
            Application
        ).filter(
            Application.job_id == job.id
        ).count()

        jobs_data.append({

            "id": job.id,

            "company_id":
                job.company_id,

            "title":
                job.title,

            "description":
                job.description,

            "location":
                job.location,

            "salary_range":
                job.salary_range,

            "is_active":
                job.is_active,

            "applications_count":
                applications_count
        })

    return {

        "skip": skip,

        "limit": limit,

        "total_jobs":
            query.count(),

        "jobs":
            jobs_data
    }


# GET SINGLE JOB

@router.get("/{job_id}")
def get_single_job(
    job_id: int,
    db: Session = Depends(get_db)
):

    job = db.query(Job).filter(
        Job.id == job_id
    ).first()

    if not job:

        raise HTTPException(
            status_code=404,
            detail="Job not found"
        )

    return job


# SAVE JOB FEATURE

@router.post("/save/{job_id}")
def save_job(
    job_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    job = db.query(Job).filter(
        Job.id == job_id
    ).first()

    if not job:

        raise HTTPException(
            status_code=404,
            detail="Job not found"
        )

    existing_saved = db.query(SavedJob).filter(
        SavedJob.user_id == current_user.id,
        SavedJob.job_id == job_id
    ).first()

    if existing_saved:

        raise HTTPException(
            status_code=400,
            detail="Job already saved"
        )

    saved = SavedJob(
        user_id=current_user.id,
        job_id=job_id
    )

    db.add(saved)

    db.commit()

    return {
        "message": "Job saved successfully"
    }


# GET SAVED JOBS

@router.get("/saved/list")
def get_saved_jobs(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    saved_jobs = db.query(SavedJob).filter(
        SavedJob.user_id == current_user.id
    ).all()

    return saved_jobs


# DELETE SAVED JOB

@router.delete("/unsave/{job_id}")
def unsave_job(
    job_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    saved_job = db.query(SavedJob).filter(
        SavedJob.user_id == current_user.id,
        SavedJob.job_id == job_id
    ).first()

    if not saved_job:

        raise HTTPException(
            status_code=404,
            detail="Saved job not found"
        )

    db.delete(saved_job)

    db.commit()

    return {
        "message": "Saved job removed"
    }