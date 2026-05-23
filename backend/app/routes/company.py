from fastapi import APIRouter, Depends, HTTPException

from sqlalchemy.orm import Session

from app.dependencies import (
    get_db,
    require_company_admin
)

from app.models.company import Company
from app.models.job import Job

from app.schemas.company import CompanyCreate


router = APIRouter(
    prefix="/company",
    tags=["Company"]
)


# CREATE COMPANY

@router.post("/create")
def create_company(
    data: CompanyCreate,
    db: Session = Depends(get_db),
    current_user=Depends(require_company_admin)
):

    company = Company(

        name=data.name,

        owner_id=current_user.id
    )

    db.add(company)

    db.commit()

    db.refresh(company)

    return {

        "message":
            "Company created successfully",

        "company_id":
            company.id
    }


# GET MY COMPANIES

@router.get("/my-company")
def get_my_company(
    db: Session = Depends(get_db),
    current_user=Depends(require_company_admin)
):

    companies = db.query(Company).filter(
        Company.owner_id == current_user.id
    ).all()

    if not companies:

        raise HTTPException(
            status_code=404,
            detail="No companies found"
        )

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