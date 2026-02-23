from fastapi import APIRouter, UploadFile, File, HTTPException
from typing import List
import os

from app.core.config import settings

router = APIRouter()


@router.post("/")
async def upload_file(file: UploadFile = File(...)):
    """Upload a PDF document for processing."""
    # Validate file type
    if not file.filename.lower().endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Only PDF files are supported")

    # Validate file size
    contents = await file.read()
    size_mb = len(contents) / (1024 * 1024)

    if size_mb > settings.max_upload_size_mb:
        raise HTTPException(
            status_code=400,
            detail=f"File too large. Max: {settings.max_upload_size_mb}MB, Got: {size_mb:.1f}MB"
        )

    # Save file to uploads directory
    filepath = os.path.join(settings.upload_dir, file.filename)
    os.makedirs(settings.upload_dir, exist_ok=True)

    with open(filepath, "wb") as f:
        f.write(contents)

    # Determine if splitting is needed
    needs_split = size_mb > settings.split_threshold_mb

    return {
        "message": "File uploaded successfully",
        "filename": file.filename,
        "size_mb": round(size_mb, 2),
        "needs_split": needs_split,
        "status": "queued",
    }


@router.post("/batch")
async def upload_batch(files: List[UploadFile] = File(...)):
    """Upload multiple PDF files at once."""
    results = []
    for file in files:
        if not file.filename.lower().endswith('.pdf'):
            results.append({"filename": file.filename, "error": "Not a PDF"})
            continue

        contents = await file.read()
        size_mb = len(contents) / (1024 * 1024)

        filepath = os.path.join(settings.upload_dir, file.filename)
        with open(filepath, "wb") as f:
            f.write(contents)

        results.append({
            "filename": file.filename,
            "size_mb": round(size_mb, 2),
            "status": "queued",
        })

    return {"uploaded": len(results), "files": results}
