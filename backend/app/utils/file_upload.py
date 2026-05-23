import os
import uuid

from fastapi import UploadFile, HTTPException


UPLOAD_FOLDER = "app/uploads"

ALLOWED_EXTENSIONS = [".pdf"]

MAX_FILE_SIZE = 5 * 1024 * 1024


def save_resume(file: UploadFile):

    if not os.path.exists(UPLOAD_FOLDER):

        os.makedirs(UPLOAD_FOLDER)

    file_extension = os.path.splitext(
        file.filename
    )[1].lower()

    if file_extension not in ALLOWED_EXTENSIONS:

        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed"
        )

    file.file.seek(0, 2)

    file_size = file.file.tell()

    file.file.seek(0)

    if file_size > MAX_FILE_SIZE:

        raise HTTPException(
            status_code=400,
            detail="File size should be less than 5MB"
        )

    unique_filename = (
        f"{uuid.uuid4()}{file_extension}"
    )

    file_path = os.path.join(
        UPLOAD_FOLDER,
        unique_filename
    )

    with open(file_path, "wb") as buffer:

        buffer.write(file.file.read())

    return file_path