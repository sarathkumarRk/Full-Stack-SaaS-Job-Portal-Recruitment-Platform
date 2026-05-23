from pydantic import BaseModel
from datetime import datetime


class ApplicationResponse(BaseModel):

    id: int
    job_id: int
    candidate_id: int
    resume_url: str
    status: str
    applied_at: datetime

    class Config:
        from_attributes = True


class UpdateApplicationStatus(BaseModel):

    status: str

    
class InterviewSchedule(BaseModel):

    interview_date: datetime
    interview_link: str    
