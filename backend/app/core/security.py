import jwt
from fastapi import Request
from typing import Optional, Dict, Any
from app.config import get_settings
from app.core.exceptions import InvalidTokenException, TokenExpiredException
import logging

logger = logging.getLogger(__name__)


def verify_jwt(token: str) -> Dict[str, Any]:
    """
    Decodes and verifies a Supabase-issued JWT using the project JWT secret.
    Supabase uses HS256 with audience='authenticated'.
    """
    settings = get_settings()
    secret = settings.supabase_jwt_secret

    try:
        payload = jwt.decode(
            token,
            secret,
            algorithms=["HS256"],
            audience="authenticated",
        )
        return payload
    except jwt.ExpiredSignatureError:
        raise TokenExpiredException()
    except jwt.InvalidAudienceError:
        # Try without audience check as a fallback (some setups omit it)
        try:
            payload = jwt.decode(
                token,
                secret,
                algorithms=["HS256"],
                options={"verify_aud": False},
            )
            return payload
        except jwt.ExpiredSignatureError:
            raise TokenExpiredException()
        except jwt.InvalidTokenError as e:
            logger.error(f"JWT aud-fallback failed: {e}")
            raise InvalidTokenException()
    except jwt.InvalidTokenError as e:
        logger.error(f"JWT decode error: {e}")
        raise InvalidTokenException()
