from sqlalchemy import (
    Column,
    Integer,
    Text,
    String,
    ForeignKey,
    DateTime
)

from sqlalchemy.orm import relationship

from datetime import datetime

from app.database import Base


class CandidateProfile(Base):

    __tablename__ = "candidate_profiles"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False
    )

    skills = Column(
        Text,
        nullable=True
    )

    experience = Column(
        Text,
        nullable=True
    )

    resume_file = Column(
        String(500),
        nullable=True
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )

    # USER RELATIONSHIP

    user = relationship(
        "User",
        back_populates="candidate_profile"
    )