from fastapi import (Request,HTTPException)
from fastapi.responses import (JSONResponse)
from fastapi.exceptions import (RequestValidationError)
import traceback

async def http_exception_handler(request: Request,exc: HTTPException):
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "success": False,
            "error": {
                "code": exc.status_code,
                "message": exc.detail
            }
        }
    )

async def validation_exception_handler(request: Request,exc: RequestValidationError):
    return JSONResponse(
        status_code=422,
        content={
            "success": False,
            "error": {
                "code": 422,
                "message": "Validation Error",
                "details": exc.errors()
            }
        }
    )

async def global_exception_handler(request: Request,exc: Exception):
    traceback.print_exc()
    return JSONResponse(
        status_code=500,
        content={
            "success": False,
            "error": {
                "code": 500,
                "message": str(exc)
            }
        }
    )

