from typing import Dict, Any
from fastapi import Depends, Request
from app.core.security import extract_token_from_request, verify_jwt
from app.core.exceptions import InvalidTokenException

def get_current_user(request: Request) -> Dict[str, Any]:
    """
    Dependency equivalent to parsing the authentication bearer token.
    Extracts the user ID and data from the Supabase JWT.
    """
    token = extract_token_from_request(request)
    if not token:
        raise InvalidTokenException("Missing or invalid Authorization header")
    try:
        payload = verify_jwt(token)
        return payload
    except Exception as e:
        raise InvalidTokenException(str(e))
