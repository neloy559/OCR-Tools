from fastapi import APIRouter

router = APIRouter()


@router.get("/")
async def list_tools():
    """List all available processing tools."""
    return {
        "tools": [
            {
                "id": "tesseract_ocr",
                "name": "Tesseract OCR",
                "description": "Extract text from scanned PDFs",
                "status": "active",
                "processed_count": 0,
                "accuracy": "--",
            },
            {
                "id": "pdf_split",
                "name": "PDF Splitter",
                "description": "Split large PDFs into smaller parts",
                "status": "active",
                "processed_count": 0,
            },
            {
                "id": "text_export",
                "name": "Text Export",
                "description": "Export OCR results to TXT, DOCX, JSON, or CSV",
                "status": "active",
                "processed_count": 0,
            },
            {
                "id": "merge_results",
                "name": "Merge Results",
                "description": "Combine OCR results from multiple parts",
                "status": "active",
                "processed_count": 0,
            },
            {
                "id": "auto_enhance",
                "name": "Auto Enhance",
                "description": "Enhance image quality before OCR",
                "status": "beta",
                "processed_count": 0,
            },
            {
                "id": "multi_language",
                "name": "Multi-Language",
                "description": "OCR support for 100+ languages",
                "status": "coming_soon",
                "processed_count": 0,
            },
        ]
    }


@router.get("/stats")
async def tool_stats():
    """Get aggregated tool statistics."""
    # TODO: Query from database
    return {
        "total_processed": 0,
        "average_accuracy": "--",
        "active_tools": 5,
        "most_used": "--",
    }
