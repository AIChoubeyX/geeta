from fastapi import Request
from starlette.middleware.base import BaseHTTPMiddleware
from app.core.security import extract_token_from_request

class AuthMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        """
        Optional middleware to intercept raw requests and inspect tokens.
        Note: Currently bypassed; FastAPI dependencies handle granular auth.
        """
        response = await call_next(request)
        return response
