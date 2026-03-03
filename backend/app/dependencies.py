from fastapi import Depends, Request
from typing import Dict, Any, Optional
from app.core.security import verify_jwt
from app.core.exceptions import InvalidTokenException
from app.core.supabase_client import get_supabase_client
from supabase import Client


def _extract_token(request: Request) -> Optional[str]:
    """Internal helper: extract raw Bearer token from Authorization header."""
    auth_header = request.headers.get("Authorization")
    if not auth_header:
        return None
    parts = auth_header.split()
    if len(parts) == 2 and parts[0].lower() == "bearer":
        return parts[1]
    return None


def get_db_client() -> Client:
    """Dependency: returns the Supabase anon client (RLS enforced by DB)."""
    return get_supabase_client()


def get_current_user_payload(request: Request) -> Dict[str, Any]:
    """
    FastAPI dependency. Extracts, verifies, and decodes the JWT token
    from the Authorization header. Returns the decoded payload dict.
    Raises 401 if token is missing, invalid, or expired.
    """
    token = _extract_token(request)
    if not token:
        raise InvalidTokenException(detail="Authorization header missing or malformed")
    return verify_jwt(token)


def get_current_user_id(
    payload: Dict[str, Any] = Depends(get_current_user_payload),
) -> str:
    """
    FastAPI dependency. Extracts the user UUID (sub claim) from the payload.
    """
    user_id = payload.get("sub")
    if not user_id:
        raise InvalidTokenException(detail="Token missing subject claim")
    return user_id


def get_authenticated_client(
    request: Request,
    _payload: Dict[str, Any] = Depends(get_current_user_payload),
) -> Client:
    """
    FastAPI dependency. Returns Supabase client authenticated with the
    current user's JWT, so PostgREST enforces that user's RLS policies.
    """
    token = _extract_token(request)
    client = get_supabase_client()
    if token:
        client.postgrest.auth(token)
    return client
