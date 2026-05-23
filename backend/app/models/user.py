from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime

from app.database import Base


class User(Base):

    __tablename__ = "users"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    email = Column(
        String(255),
        unique=True,
        nullable=False
    )

    hashed_password = Column(
        String(255),
        nullable=False
    )

    role = Column(
        String(50),
        nullable=False
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )

    # APPLICATION RELATIONSHIP

    applications = relationship(
        "Application",
        back_populates="candidate"
    )

    # COMPANY RELATIONSHIP

    companies = relationship(
        "Company",
        back_populates="owner"
    )

    # CANDIDATE PROFILE RELATIONSHIP

    candidate_profile = relationship(
        "CandidateProfile",
        back_populates="user",
        uselist=False
    )