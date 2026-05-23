from sqlalchemy import (
    Column,
    Integer,
    String,
    ForeignKey,
    DateTime
)

from sqlalchemy.orm import relationship

from datetime import datetime

from app.database import Base


class Application(Base):

    __tablename__ = "applications"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    job_id = Column(
        Integer,
        ForeignKey("jobs.id"),
        nullable=False
    )

    candidate_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False
    )

    resume_url = Column(
        String(500),
        nullable=False
    )

    # APPLICATION STATUS

    status = Column(
        String(50),
        default="applied"
    )

    # APPLIED DATE

    applied_at = Column(
        DateTime,
        default=datetime.utcnow
    )

    # INTERVIEW FEATURES

    interview_date = Column(
        DateTime,
        nullable=True
    )

    interview_link = Column(
        String(500),
        nullable=True
    )

    # RELATIONSHIPS

    candidate = relationship(
        "User",
        back_populates="applications"
    )

    job = relationship(
        "Job",
        back_populates="applications"
    )