import logging
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.exceptions import RequestValidationError
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
from pydantic import ValidationError

from app.config import get_settings
from app.core.exceptions import AuthException, custom_http_exception_handler
from app.auth.router import router as auth_router
from app.users.router import router as users_router
from app.auth.schemas import SuccessResponse

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

settings = get_settings()

# Rate limiting
limiter = Limiter(key_func=get_remote_address)

def create_app() -> FastAPI:
    app = FastAPI(
        title="Geeta for GenZ API",
        description="Backend API powered by Python, FastAPI, and Supabase",
        version="1.0.0",
    )

    # Apply CORS
    app.add_middleware(
        CORSMiddleware,
        allow_origins=[settings.frontend_url],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    # Apply Rate Limiter
    app.state.limiter = limiter
    app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)
    app.add_exception_handler(AuthException, custom_http_exception_handler)

    @app.exception_handler(RequestValidationError)
    async def validation_exception_handler(request, exc):
        from fastapi.responses import JSONResponse
        return JSONResponse(
            status_code=422,
            content={
                "success": False,
                "error": {
                    "code": "VALIDATION_ERROR",
                    "message": str(exc),
                    "status_code": 422
                }
            }
        )

    # Include routers
    app.include_router(auth_router, prefix="/api/auth", tags=["auth"])
    app.include_router(users_router, prefix="/api/users", tags=["users"])

    @app.get("/api/health", response_model=SuccessResponse)
    def health_check():
        return SuccessResponse(
            success=True,
            data={
                "status": "healthy",
                "version": "1.0.0",
                "supabase": "connected"
            },
            message="API is running smoothly."
        )

    return app

app = create_app()
