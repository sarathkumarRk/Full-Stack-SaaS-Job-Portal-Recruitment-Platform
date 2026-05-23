from fastapi import APIRouter, Depends, HTTPException

from sqlalchemy.orm import Session

from app.dependencies import (
    get_db,
    require_candidate
)

from app.models.candidate_profile import CandidateProfile

from app.schemas.candidate_profile import (
    CandidateProfileCreate
)

router = APIRouter(
    prefix="/candidate",
    tags=["Candidate"]
)

@router.post("/profile")
def create_candidate_profile(
    data: CandidateProfileCreate,
    db: Session = Depends(get_db),
    current_user = Depends(require_candidate)
):

    existing_profile = db.query(
        CandidateProfile
    ).filter(
        CandidateProfile.user_id == current_user.id
    ).first()

    if existing_profile:

        raise HTTPException(
            status_code=400,
            detail="Profile already exists"
        )

    profile = CandidateProfile(
        user_id=current_user.id,
        skills=data.skills,
        experience=data.experience
    )

    db.add(profile)

    db.commit()

    db.refresh(profile)

    return {
        "message": "Candidate profile created"
    }

@router.get("/profile")
def get_candidate_profile(
    db: Session = Depends(get_db),
    current_user = Depends(require_candidate)
):

    profile = db.query(
        CandidateProfile
    ).filter(
        CandidateProfile.user_id == current_user.id
    ).first()

    if not profile:

        raise HTTPException(
            status_code=404,
            detail="Profile not found"
        )

    return profile