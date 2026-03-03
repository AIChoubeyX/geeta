from pydantic import BaseModel, EmailStr, Field
from typing import Optional, Dict

class UserSignupRequest(BaseModel):
    email: EmailStr = Field(..., description="User's email address")
    password: str = Field(..., min_length=6, description="User's password")
    full_name: Optional[str] = Field(None, description="User's full name")

class UserLoginRequest(BaseModel):
    email: EmailStr = Field(..., description="User's email address")
    password: str = Field(..., description="User's password")

class TokenRefreshRequest(BaseModel):
    refresh_token: str = Field(..., description="The refresh token to use to get a new access token")

class ResetPasswordRequest(BaseModel):
    email: EmailStr = Field(..., description="User's email address")

class SuccessResponse(BaseModel):
    success: bool = True
    message: Optional[str] = None
    data: Optional[Dict] = None

class AuthResponse(SuccessResponse):
    access_token: Optional[str] = None
    refresh_token: Optional[str] = None
    user: Optional[Dict] = None
