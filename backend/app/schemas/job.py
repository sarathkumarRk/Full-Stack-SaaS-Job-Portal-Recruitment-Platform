from pydantic import BaseModel


class JobCreate(BaseModel):

    title: str
    description: str
    location: str
    salary_range: str


class JobResponse(BaseModel):

    id: int
    company_id: int
    title: str
    description: str
    location: str
    salary_range: str
    is_active: bool

    class Config:
        from_attributes = True