from fastapi import (
    APIRouter,
    UploadFile,
    File,
    Depends
)

from app.dependencies import get_current_user

from app.utils.file_upload import save_resume


router = APIRouter(
    prefix="/upload",
    tags=["Upload"]
)


@router.post("/resume")
def upload_resume(
    file: UploadFile = File(...),
    current_user=Depends(get_current_user)
):

    file_path = save_resume(file)

    return {
        "message": "Resume uploaded successfully",
        "resume_url": file_path
    }