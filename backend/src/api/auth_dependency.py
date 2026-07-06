from fastapi import (Depends,HTTPException,status)
from fastapi.security import (OAuth2PasswordBearer)
from sqlalchemy.orm import Session
from src.database.database import (get_db)
from src.database.crud import (UserCRUD)
from src.services.jwt_service import (JWTService)

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")

def get_current_user(token: str = Depends(oauth2_scheme),db: Session = Depends(get_db)):
    payload = JWTService.verify_token(token)
    if payload is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,detail="Invalid token.")

    user = UserCRUD.get_by_id(db,int(payload["sub"]))

    if user is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,detail="User not found.")

    if not user.is_active:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN,detail="User is disabled.")

    return user

