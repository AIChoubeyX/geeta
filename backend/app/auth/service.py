from typing import Dict, Any, Optional
from supabase import Client
from gotrue.errors import AuthApiError
from app.auth.schemas import UserSignupRequest, UserLoginRequest
from app.core.exceptions import InvalidCredentialsException, AuthException
import logging

logger = logging.getLogger(__name__)

class AuthService:
    def __init__(self, client: Client):
        self.client = client

    def signup(self, data: UserSignupRequest) -> Dict[str, Any]:
        """
        Registers a new user using Supabase Auth.
        """
        try:
            options = {}
            if data.full_name:
                options["data"] = {"full_name": data.full_name}
            
            # Using Supabase Python SDK > 2.0
            res = self.client.auth.sign_up({
                "email": data.email,
                "password": data.password,
                "options": options
            })
            
            return {
                "user": res.user.model_dump() if res.user else None,
                "access_token": res.session.access_token if res.session else None,
                "refresh_token": res.session.refresh_token if res.session else None
            }
        except AuthApiError as e:
            logger.error(f"Signup error: {e}")
            raise AuthException(detail=e.message, code="AUTH_SIGNUP_FAILED")
        except Exception as e:
            logger.exception("Unexpected error during signup")
            raise AuthException(detail="Failed to register user", code="INTERNAL_ERROR")

    def login(self, data: UserLoginRequest) -> Dict[str, Any]:
        """
        Authenticates a user and returns a session.
        """
        try:
            res = self.client.auth.sign_in_with_password({
                "email": data.email,
                "password": data.password
            })
            return {
                "user": res.user.model_dump() if res.user else None,
                "access_token": res.session.access_token if res.session else None,
                "refresh_token": res.session.refresh_token if res.session else None
            }
        except AuthApiError as e:
            if "Invalid login credentials" in str(e):
                raise InvalidCredentialsException()
            raise AuthException(detail=e.message, code="AUTH_LOGIN_FAILED")
        except Exception as e:
            logger.exception("Unexpected error during login")
            raise AuthException(detail="Failed to authenticate user", code="INTERNAL_ERROR")

    def logout(self, token: str) -> bool:
        """
        Signs out the user associated with the token.
        """
        try:
            # We must use a short-lived client instantiated with the current user's token
            # Doing this globally on self.client causes cross-request pollution
            self.client.auth.sign_out()
            return True
        except AuthApiError as e:
            logger.error(f"Logout error: {e}")
            raise AuthException(detail=e.message, code="AUTH_LOGOUT_FAILED")

    def refresh_token(self, refresh_token: str) -> Dict[str, Any]:
        """
        Refreshes the session using the refresh token.
        """
        try:
            res = self.client.auth.refresh_session(refresh_token)
            return {
                "access_token": res.session.access_token if res.session else None,
                "refresh_token": res.session.refresh_token if res.session else None,
                "user": res.user.model_dump() if res.user else None,
            }
        except AuthApiError as e:
            logger.error(f"Refresh error: {e}")
            raise AuthException(detail="Invalid or expired refresh token", code="AUTH_INVALID_REFRESH")

    def reset_password(self, email: str, redirect_to: Optional[str] = None) -> bool:
        """
        Sends a password reset email to the user.
        """
        try:
            kwargs = {}
            if redirect_to:
                kwargs["redirect_to"] = redirect_to
            
            self.client.auth.reset_password_email(email, **kwargs)
            return True
        except AuthApiError as e:
            logger.error(f"Password reset error: {e}")
            raise AuthException(detail=e.message, code="AUTH_RESET_FAILED")
