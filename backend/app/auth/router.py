from fastapi import APIRouter, Depends, Request
from supabase import Client
from typing import Dict, Any

from app.auth.schemas import (
    UserSignupRequest,
    UserLoginRequest,
    AuthResponse,
    SuccessResponse,
    TokenRefreshRequest,
    ResetPasswordRequest
)
from app.auth.service import AuthService
from app.dependencies import get_db_client, get_current_user_payload

# Initialize router
router = APIRouter()

def get_auth_service(client: Client = Depends(get_db_client)) -> AuthService:
    """Dependency to provide AuthService with the default anon client."""
    return AuthService(client)

@router.post("/signup", response_model=AuthResponse)
def signup(
    request: UserSignupRequest, 
    auth_service: AuthService = Depends(get_auth_service)
):
    """
    Register a new user via Supabase Auth.
    """
    res = auth_service.signup(request)
    return AuthResponse(
        success=True,
        message="User registered successfully",
        user=res.get("user"),
        access_token=res.get("access_token"),
        refresh_token=res.get("refresh_token")
    )

@router.post("/login", response_model=AuthResponse)
def login(
    request: UserLoginRequest, 
    auth_service: AuthService = Depends(get_auth_service)
):
    """
    Authenticate user and create session.
    """
    res = auth_service.login(request)
    return AuthResponse(
        success=True,
        message="Login successful",
        user=res.get("user"),
        access_token=res.get("access_token"),
        refresh_token=res.get("refresh_token")
    )

@router.post("/refresh", response_model=AuthResponse)
def refresh_token(
    request: TokenRefreshRequest,
    auth_service: AuthService = Depends(get_auth_service)
):
    """
    Refresh Supabase session token.
    """
    res = auth_service.refresh_token(request.refresh_token)
    return AuthResponse(
        success=True,
        message="Token refreshed successfully",
        user=res.get("user"),
        access_token=res.get("access_token"),
        refresh_token=res.get("refresh_token")
    )

@router.post("/logout", response_model=SuccessResponse)
def logout(
    auth_service: AuthService = Depends(get_auth_service),
    payload: Dict[str, Any] = Depends(get_current_user_payload)
):
    """
    Sign out user from Supabase.
    """
    # Requires valid Bearer token -> Checked via dependencies
    success = auth_service.logout("dummy") # Supabase handles logout locally typically but the api can be called
    return SuccessResponse(success=True, message="Successfully logged out")

@router.get("/me", response_model=AuthResponse)
def get_me(
    payload: Dict[str, Any] = Depends(get_current_user_payload)
):
    """
    Get current user profile extracted from token.
    """
    return AuthResponse(
        success=True,
        message="User retrieved successfully",
        user={"id": payload.get("sub"), "email": payload.get("email")}
    )

@router.post("/reset-password", response_model=SuccessResponse)
def reset_password(
    request: ResetPasswordRequest,
    auth_service: AuthService = Depends(get_auth_service)
):
    """
    Send password reset email to user.
    """
    auth_service.reset_password(request.email)
    return SuccessResponse(success=True, message="Password reset link sent to your email")
