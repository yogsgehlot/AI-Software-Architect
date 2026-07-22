from fastapi import (APIRouter,Depends,HTTPException)
from sqlalchemy.orm import Session
from src.database.database import (get_db)
from src.models.request_models import (RegisterRequest,LoginRequest)
from src.services.user_service import (UserService)
from src.api.auth_dependency import (get_current_user, oauth2_scheme)
from src.services.jwt_service import (JWTService)
from pydantic import BaseModel

router = APIRouter(prefix="/auth",tags=["Authentication"])

@router.post("/register")
def register(request: RegisterRequest,db: Session = Depends(get_db)):
    try:
        user = UserService.create_user(db,request.full_name,request.email,request.password)
        return {
            "success": True,
            "message": "User registered successfully.",
            "data": {
                "user": {
                    "id": user.id,
                    "full_name": user.full_name,
                    "email": user.email
                }
            }
        }

    except Exception as e:
        raise HTTPException(status_code=400,detail=str(e))

@router.post("/login")
def login(request: LoginRequest,db: Session = Depends(get_db)):
    result = UserService.login(db,request.email,request.password)
    user = result["user"]
    return {
        "success": True,
        "message": "Login successful.",
        "data": {
            "access_token": result["access_token"],
            "refresh_token": result["refresh_token"],
            "token_type": result["token_type"],
            "user": {
                "id": user.id,
                "full_name": user.full_name,
                "email": user.email,
                "is_admin": user.is_admin
            }
        }
    }

@router.get("/me")
def get_me(current_user = Depends(get_current_user)):
    return {
        "success": True,
        "message": "Profile retrieved successfully.",
        "data": {
            "user": {
                "id": current_user.id,
                "full_name": current_user.full_name,
                "email": current_user.email,
                "is_admin": current_user.is_admin,
                "is_verified": current_user.is_verified
            }
        }
    }

class RefreshRequest(BaseModel):
    refresh_token: str

@router.post("/refresh")
def refresh(request: RefreshRequest):
    payload = JWTService.verify_token(request.refresh_token)
    if payload is None or payload.get("type") != "refresh":
        raise HTTPException(status_code=401,detail="Invalid or expired refresh token.")
    
    new_access_token = JWTService.create_access_token(int(payload["sub"]), payload["email"])
    new_refresh_token = JWTService.create_refresh_token(int(payload["sub"]), payload["email"])
    return {
        "success": True,
        "message": "Token refreshed successfully.",
        "data": {
            "access_token": new_access_token,
            "refresh_token": new_refresh_token,
            "token_type": "Bearer"
        }
    }

@router.post("/logout")
def logout(current_user = Depends(get_current_user), token: str = Depends(oauth2_scheme)):
    JWTService.blacklist_token(token)
    return {
        "success": True,
        "message": "Logout successful.",
        "data": None
    }