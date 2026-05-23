from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine

# IMPORT ROUTERS

from app.routes.auth import router as auth_router
from app.routes.company import router as company_router
from app.routes.jobs import router as jobs_router
from app.routes.applications import router as applications_router
from app.routes.upload import router as upload_router
from app.routes.admin import router as admin_router
from app.routes.candidate import router as candidate_profile_router


# CREATE DATABASE TABLES

Base.metadata.create_all(bind=engine)


# FASTAPI APP

app = FastAPI(
    title="Job Portal API"
)


# CORS

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# INCLUDE ROUTERS

app.include_router(auth_router)

app.include_router(company_router)

app.include_router(jobs_router)

app.include_router(applications_router)

app.include_router(upload_router)

app.include_router(admin_router)

# CANDIDATE PROFILE ROUTER

app.include_router(candidate_profile_router)


# ROOT API

@app.get("/")
def root():

    return {
        "message": "Job Portal API Running"
    }