from fastapi import APIRouter, Depends, UploadFile, File
from supabase import Client
from typing import Dict, Any

from app.users.schemas import UserProfileUpdate, UserProfileResponse, UserStatsResponse
from app.users.service import UserService
from app.dependencies import get_current_user_id, get_authenticated_client
from app.auth.schemas import SuccessResponse

router = APIRouter()

def get_user_service(client: Client = Depends(get_authenticated_client)) -> UserService:
    return UserService(client)

@router.get("/profile", response_model=UserProfileResponse)
def get_profile(
    user_id: str = Depends(get_current_user_id),
    user_service: UserService = Depends(get_user_service)
):
    profile = user_service.get_profile(user_id)
    return UserProfileResponse(profile=profile, message="Profile retrieved successfully")

@router.put("/profile", response_model=UserProfileResponse)
def update_profile(
    update_data: UserProfileUpdate,
    user_id: str = Depends(get_current_user_id),
    user_service: UserService = Depends(get_user_service)
):
    updated_profile = user_service.update_profile(user_id, update_data)
    return UserProfileResponse(profile=updated_profile, message="Profile updated successfully")

@router.post("/avatar", response_model=SuccessResponse)
async def upload_avatar(
    file: UploadFile = File(...),
    user_id: str = Depends(get_current_user_id),
    user_service: UserService = Depends(get_user_service)
):
    contents = await file.read()
    # Ensure valid file
    if not contents:
        return SuccessResponse(success=False, message="Empty file provided")
    
    avatar_url = user_service.upload_avatar(user_id, contents, file.filename)
    return SuccessResponse(message="Avatar uploaded successfully", data={"avatar_url": avatar_url})

@router.delete("/account", response_model=SuccessResponse)
def delete_account(
    user_id: str = Depends(get_current_user_id),
    user_service: UserService = Depends(get_user_service)
):
    user_service.delete_account(user_id)
    return SuccessResponse(message="User account deleted successfully")

@router.get("/stats", response_model=UserStatsResponse)
def get_stats(
    user_id: str = Depends(get_current_user_id),
    user_service: UserService = Depends(get_user_service)
):
    stats = user_service.get_stats(user_id)
    return UserStatsResponse(stats=stats, message="Stats retrieved successfully")
