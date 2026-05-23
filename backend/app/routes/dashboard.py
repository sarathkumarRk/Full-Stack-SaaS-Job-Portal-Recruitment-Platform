from fastapi import APIRouter, Depends

from sqlalchemy.orm import Session

from app.dependencies import (
    get_db,
    require_company_admin,
    require_candidate
)

from app.models.company import Company
from app.models.job import Job
from app.models.application import Application


router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)

@router.get("/company")
def company_dashboard(
    db: Session = Depends(get_db),
    current_user = Depends(require_company_admin)
):

    company = db.query(Company).filter(
        Company.owner_id == current_user.id
    ).first()

    total_jobs = db.query(Job).filter(
        Job.company_id == company.id
    ).count()

    total_applications = db.query(
        Application
    ).join(
        Job,
        Job.id == Application.job_id
    ).filter(
        Job.company_id == company.id
    ).count()

    return {
        "total_jobs": total_jobs,
        "total_applications": total_applications
    }

@router.get("/candidate")
def candidate_dashboard(
    db: Session = Depends(get_db),
    current_user = Depends(require_candidate)
):

    applications = db.query(
        Application
    ).filter(
        Application.candidate_id == current_user.id
    ).all()

    return applications