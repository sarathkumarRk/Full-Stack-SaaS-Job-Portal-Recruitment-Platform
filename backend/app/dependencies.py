from jose import JWTError, jwt

from fastapi import (
    Depends,
    HTTPException,
    status
)

from fastapi.security import HTTPBearer

from sqlalchemy.orm import Session

from app.database import SessionLocal

from app.models.user import User

from app.config import (
    SECRET_KEY,
    ALGORITHM
)

oauth2_scheme = HTTPBearer()


def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()


def get_current_user(
    credentials = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):

    token = credentials.credentials

    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid token"
    )

    try:

        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )

        user_id = payload.get("id")

        if user_id is None:

            raise credentials_exception

    except JWTError:

        raise credentials_exception

    user = db.query(User).filter(
        User.id == user_id
    ).first()

    if user is None:

        raise credentials_exception

    return user


def require_company_admin(
    current_user: User = Depends(get_current_user)
):

    if current_user.role != "company_admin":

        raise HTTPException(
            status_code=403,
            detail="Only company admin allowed"
        )

    return current_user


def require_candidate(
    current_user: User = Depends(get_current_user)
):

    if current_user.role != "candidate":

        raise HTTPException(
            status_code=403,
            detail="Only candidate allowed"
        )

    return current_user


def require_admin(
    current_user: User = Depends(get_current_user)
):

    if current_user.role != "admin":

        raise HTTPException(
            status_code=403,
            detail="Only admin allowed"
        )

    return current_user