from fastapi import HTTPException, status

class AuthException(HTTPException):
    def __init__(self, detail: str, status_code: int = status.HTTP_401_UNAUTHORIZED, code: str = "AUTH_ERROR"):
        self.code = code
        super().__init__(status_code=status_code, detail=detail)

class InvalidCredentialsException(AuthException):
    def __init__(self, detail: str = "Invalid credentials"):
        super().__init__(detail=detail, status_code=status.HTTP_401_UNAUTHORIZED, code="AUTH_INVALID_CREDENTIALS")

class InvalidTokenException(AuthException):
    def __init__(self, detail: str = "Invalid token"):
        super().__init__(detail=detail, status_code=status.HTTP_401_UNAUTHORIZED, code="AUTH_INVALID_TOKEN")

class TokenExpiredException(AuthException):
    def __init__(self, detail: str = "Token has expired"):
        super().__init__(detail=detail, status_code=status.HTTP_401_UNAUTHORIZED, code="AUTH_TOKEN_EXPIRED")

class NotFoundException(HTTPException):
    def __init__(self, detail: str = "Resource not found"):
        super().__init__(status_code=status.HTTP_404_NOT_FOUND, detail=detail)

class UserNotFoundException(NotFoundException):
    def __init__(self, detail: str = "User not found"):
        super().__init__(detail=detail)

def custom_http_exception_handler(request, exc: HTTPException):
    from fastapi.responses import JSONResponse
    code = getattr(exc, "code", "HTTP_ERROR")
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "success": False,
            "error": {
                "code": code,
                "message": exc.detail,
                "status_code": exc.status_code
            }
        }
    )
