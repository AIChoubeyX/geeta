from pydantic import BaseModel, Field, HttpUrl
from typing import Optional, Dict

class UserProfileUpdate(BaseModel):
    display_name: Optional[str] = Field(None, max_length=100)
    bio: Optional[str] = Field(None, max_length=500)
    location: Optional[str] = Field(None, max_length=100)
    preferred_language: Optional[str] = Field(None, max_length=10)
    theme: Optional[str] = Field(None, max_length=20)
    onboarding_completed: Optional[bool] = None

class UserProfileResponse(BaseModel):
    success: bool = True
    profile: Dict
    message: Optional[str] = None

class UserStatsResponse(BaseModel):
    success: bool = True
    stats: Dict
    message: Optional[str] = None
