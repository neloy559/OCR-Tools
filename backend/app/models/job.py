import uuid
from datetime import datetime
from sqlalchemy import Column, String, DateTime, ForeignKey, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship

from app.database.base import Base


class Job(Base):
    __tablename__ = "jobs"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    document_part_id = Column(UUID(as_uuid=True), ForeignKey("document_parts.id"), nullable=False)
    tool_name = Column(String(100), nullable=False)  # tesseract_ocr, pdf_split, text_export, merge
    status = Column(String(50), default="queued")  # queued, running, completed, failed
    started_at = Column(DateTime, nullable=True)
    finished_at = Column(DateTime, nullable=True)
    error_message = Column(Text, nullable=True)

    # Relationships
    document_part = relationship("DocumentPart", back_populates="jobs")

    def __repr__(self):
        return f"<Job(tool={self.tool_name}, status={self.status})>"
