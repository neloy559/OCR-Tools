import uuid
from datetime import datetime
from sqlalchemy import Column, String, Integer, BigInteger, DateTime, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship

from app.database.base import Base


class Document(Base):
    __tablename__ = "documents"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    original_filename = Column(String(500), nullable=False)
    original_size = Column(BigInteger, nullable=False)  # size in bytes
    status = Column(String(50), default="pending")  # pending, splitting, processing, completed, failed
    total_parts = Column(Integer, default=1)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    user = relationship("User", back_populates="documents")
    parts = relationship("DocumentPart", back_populates="document", cascade="all, delete-orphan")

    def __repr__(self):
        return f"<Document(filename={self.original_filename}, status={self.status})>"
