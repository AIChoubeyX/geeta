from typing import Dict, Any, Optional
from supabase import Client
from app.users.schemas import UserProfileUpdate
from app.core.exceptions import UserNotFoundException, AuthException
from app.core.supabase_client import get_supabase_admin
from gotrue.errors import AuthApiError
import uuid
import os
import mimetypes
import logging

logger = logging.getLogger(__name__)

class UserService:
    def __init__(self, client: Client):
        self.client = client

    def get_profile(self, user_id: str) -> Dict[str, Any]:
        try:
            res = self.client.table("profiles").select("*").eq("id", user_id).single().execute()
            if not res.data:
                raise UserNotFoundException()
            return res.data
        except Exception as e:
            logger.error(f"Error fetching profile: {e}")
            raise UserNotFoundException()

    def update_profile(self, user_id: str, data: UserProfileUpdate) -> Dict[str, Any]:
        update_data = {k: v for k, v in data.model_dump().items() if v is not None}
        if not update_data:
            return self.get_profile(user_id)
        
        try:
            # Assumes JWT is active. Update automatically bounded to current UID by RLS policy.
            # Using eq("id", user_id) validates the schema mapping
            res = self.client.table("profiles").update(update_data).eq("id", user_id).execute()
            if not res.data:
                raise UserNotFoundException()
            return res.data[0]
        except Exception as e:
            logger.error(f"Error updating profile: {e}")
            raise AuthException(detail="Failed to update profile", code="USER_UPDATE_FAILED")

    def upload_avatar(self, user_id: str, file_bytes: bytes, filename: str) -> str:
        try:
            # Need to create 'avatars' storage bucket beforehand
            ext = os.path.splitext(filename)[1]
            unique_name = f"{user_id}/{uuid.uuid4()}{ext}"
            content_type = mimetypes.guess_type(filename)[0] or "application/octet-stream"
            
            self.client.storage.from_("avatars").upload(
                file=file_bytes,
                path=unique_name,
                file_options={"content-type": content_type, "upsert": "true"}
            )
            
            public_url = self.client.storage.from_("avatars").get_public_url(unique_name)
            
            # Update user profile with new URL
            self.client.table("profiles").update({"avatar_url": public_url}).eq("id", user_id).execute()
            
            return public_url
        except Exception as e:
            logger.exception("Failed to upload avatar")
            raise AuthException(detail="Failed to upload avatar", code="INTERNAL_ERROR")

    def delete_account(self, user_id: str) -> bool:
        try:
            admin_client = get_supabase_admin()
            
            # Use admin bypass to delete auth instance
            res = admin_client.auth.admin.delete_user(user_id)
            # Associated profiles row is deleted automatically via "ON DELETE CASCADE" in SQL schema
            return True
        except Exception as e:
            logger.exception("Error deleting user account")
            raise AuthException(detail="Failed to delete account", code="INTERNAL_ERROR")

    def get_stats(self, user_id: str) -> Dict[str, Any]:
        try:
            res = self.client.table("profiles").select("xp, streak").eq("id", user_id).single().execute()
            if not res.data:
                raise UserNotFoundException()
            return res.data
        except Exception as e:
            logger.exception("Error fetching stats")
            raise UserNotFoundException()
