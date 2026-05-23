from pydantic import BaseModel


class CandidateProfileCreate(BaseModel):

    skills: str
    experience: str


class CandidateProfileResponse(BaseModel):

    id: int
    user_id: int
    skills: str
    experience: str
    resume_file: str | None = None

    class Config:
        from_attributes = True