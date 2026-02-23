import os
from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse
from typing import Optional

from app.core.config import settings

router = APIRouter()


@router.get("/")
async def list_documents(
    status: Optional[str] = None,
    page: int = 1,
    limit: int = 20,
):
    """List all documents with optional filtering."""
    # TODO: Query from database
    return {
        "documents": [],
        "total": 0,
        "page": page,
        "limit": limit,
    }


@router.get("/{document_id}")
async def get_document(document_id: str):
    """Get a single document by ID."""
    # TODO: Query from database
    raise HTTPException(status_code=404, detail="Document not found")


@router.get("/{document_id}/download")
async def download_document(document_id: str):
    """Download a completed document file."""
    # TODO: Look up document in database by ID to get the filename
    # For now, scan the uploads directory for a matching file
    upload_dir = os.path.abspath(settings.upload_dir)

    if not os.path.isdir(upload_dir):
        raise HTTPException(status_code=404, detail="Upload directory not found")

    # In production, this would query the DB for the document's file path
    # For now, we'll try to find the file by document_id as filename prefix
    for filename in os.listdir(upload_dir):
        filepath = os.path.join(upload_dir, filename)
        if os.path.isfile(filepath) and filename.lower().endswith('.pdf'):
            # Match by document_id (in production: match by DB record)
            if document_id in filename or document_id == filename:
                return FileResponse(
                    path=filepath,
                    filename=filename,
                    media_type="application/pdf",
                    headers={
                        "Content-Disposition": f"attachment; filename=\"{filename}\""
                    },
                )

    raise HTTPException(status_code=404, detail="Document file not found")


@router.delete("/{document_id}")
async def delete_document(document_id: str):
    """Delete a document and all its parts/jobs."""
    # TODO: Delete from database and remove files
    return {"message": f"Document {document_id} deleted"}
