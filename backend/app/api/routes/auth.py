from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm

router = APIRouter()


@router.post("/register")
async def register(email: str, password: str):
    """Register a new user."""
    return {"message": "User registered", "email": email}


@router.post("/login")
async def login(form_data: OAuth2PasswordRequestForm = Depends()):
    """Login and get JWT token."""
    return {
        "access_token": "mock-token",
        "token_type": "bearer",
    }


@router.get("/me")
async def get_current_user():
    """Get current user profile."""
    return {
        "id": "mock-uuid",
        "email": "john@example.com",
        "plan": "professional",
        "telegram_id": "@johndoe",
    }
