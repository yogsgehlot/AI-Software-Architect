from src.database.models import User
from src.database.crud import UserCRUD
from src.services.security_service import (SecurityService)
from src.services.jwt_service import (JWTService)
from fastapi import HTTPException   

class UserService:
    @staticmethod
    def create_user(db,full_name,email,password):
        existing = UserCRUD.get_by_email(db,email)

        if existing:
            raise Exception("Email already exists.")

        if len(password) < 8:
            raise Exception("Password must contain at least 8 characters.")

        hashed = SecurityService.hash_password(password)
        user = User(full_name=full_name,email=email,password_hash=hashed)
        return UserCRUD.create(db,user)
    
    @staticmethod
    def login(db,email,password):
        user = UserCRUD.get_by_email(db,email)

        if user is None:
            raise HTTPException(status_code=401,detail="Invalid email or password.")

        if not user.is_active:
            raise HTTPException(status_code=403,detail="Account is disabled.")

        if not SecurityService.verify_password(password,user.password_hash):
            raise HTTPException(status_code=401,detail="Invalid email or password.")

        access_token = JWTService.create_access_token(user.id,user.email)
        refresh_token = JWTService.create_refresh_token(user.id,user.email)
        return {
            "user": user,
            "access_token": access_token,
            "refresh_token": refresh_token,
            "token_type": "Bearer"
        }