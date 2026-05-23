from fastapi import (
    APIRouter,
    Depends,
    UploadFile,
    File,
    HTTPException
)

from sqlalchemy.orm import Session

from app.dependencies import (
    get_db,
    require_candidate,
    get_current_user
)

from app.models.application import Application
from app.models.job import Job
from app.models.company import Company

from app.schemas.application import (
    UpdateApplicationStatus,
    InterviewSchedule
)

from app.utils.file_upload import save_resume
from app.utils.email import send_email


router = APIRouter(
    prefix="/applications",
    tags=["Applications"]
)


# APPLY FOR JOB

@router.post("/apply/{job_id}")
async def apply_for_job(
    job_id: int,
    resume: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user=Depends(require_candidate)
):

    # CHECK JOB

    job = db.query(Job).filter(
        Job.id == job_id
    ).first()

    if not job:

        raise HTTPException(
            status_code=404,
            detail="Job not found"
        )

    # PREVENT DUPLICATE APPLICATION

    existing_application = db.query(Application).filter(
        Application.job_id == job_id,
        Application.candidate_id == current_user.id
    ).first()

    if existing_application:

        raise HTTPException(
            status_code=400,
            detail="You already applied"
        )

    # PDF VALIDATION

    if not resume.filename.endswith(".pdf"):

        raise HTTPException(
            status_code=400,
            detail="Only PDF files allowed"
        )

    # SAVE RESUME

    resume_path = save_resume(resume)

    # CREATE APPLICATION

    application = Application(
        job_id=job_id,
        candidate_id=current_user.id,
        resume_url=resume_path,
        status="applied"
    )

    db.add(application)

    db.commit()

    db.refresh(application)

    # SEND EMAIL

    await send_email(
        subject="Application Submitted",
        email=current_user.email,
        body=f"""
        <h2>Application Successful</h2>

        <p>
            You successfully applied for:
            <b>{job.title}</b>
        </p>

        <p>Status: Applied</p>
        """
    )

    return {
        "message": "Application submitted successfully",
        "application_id": application.id
    }


# UPDATE APPLICATION STATUS

@router.put("/status/{application_id}")
async def update_application_status(
    application_id: int,
    data: UpdateApplicationStatus,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    application = db.query(Application).filter(
        Application.id == application_id
    ).first()

    if not application:

        raise HTTPException(
            status_code=404,
            detail="Application not found"
        )

    allowed_status = [
        "applied",
        "shortlisted",
        "interview",
        "hired",
        "rejected"
    ]

    if data.status not in allowed_status:

        raise HTTPException(
            status_code=400,
            detail="Invalid application status"
        )

    application.status = data.status

    db.commit()

    db.refresh(application)

    # EMAIL NOTIFICATION

    candidate = application.candidate

    await send_email(
        subject="Application Status Updated",
        email=candidate.email,
        body=f"""
        <h2>Status Updated</h2>

        <p>
            Your application status changed to:
            <b>{data.status}</b>
        </p>
        """
    )

    return {
        "message": "Application status updated"
    }


# SCHEDULE INTERVIEW

@router.put("/schedule/{application_id}")
async def schedule_interview(
    application_id: int,
    data: InterviewSchedule,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    application = db.query(Application).filter(
        Application.id == application_id
    ).first()

    if not application:

        raise HTTPException(
            status_code=404,
            detail="Application not found"
        )

    # UPDATE INTERVIEW DETAILS

    application.interview_date = data.interview_date

    application.interview_link = data.interview_link

    application.status = "interview"

    db.commit()

    db.refresh(application)

    # SEND EMAIL

    candidate = application.candidate

    await send_email(
        subject="Interview Scheduled",
        email=candidate.email,
        body=f"""
        <h2>Interview Scheduled</h2>

        <p>
            Your interview has been scheduled.
        </p>

        <p>
            Interview Date:
            <b>{data.interview_date}</b>
        </p>

        <p>
            Interview Link:
            <a href="{data.interview_link}">
                Join Interview
            </a>
        </p>
        """
    )

    return {
        "message": "Interview scheduled successfully"
    }


# VIEW APPLICATIONS FOR A JOB

@router.get("/job/{job_id}")
def view_job_applications(
    job_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    # CHECK COMPANY

    company = db.query(Company).filter(
        Company.owner_id == current_user.id
    ).first()

    if not company:

        raise HTTPException(
            status_code=403,
            detail="Not authorized"
        )

    # CHECK JOB OWNERSHIP

    job = db.query(Job).filter(
        Job.id == job_id,
        Job.company_id == company.id
    ).first()

    if not job:

        raise HTTPException(
            status_code=404,
            detail="Job not found"
        )

    applications = db.query(Application).filter(
        Application.job_id == job_id
    ).all()

    return applications


# MY APPLICATIONS

@router.get("/my-applications")
def my_applications(
    db: Session = Depends(get_db),
    current_user=Depends(require_candidate)
):

    applications = db.query(Application).filter(
        Application.candidate_id == current_user.id
    ).all()

    return applications