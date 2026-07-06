from datetime import (datetime,timedelta)
from jose import (jwt,JWTError)
from src.config.settings import (JWT_SECRET_KEY,JWT_ALGORITHM,JWT_ACCESS_TOKEN_EXPIRE_MINUTES)

class JWTService:
    @staticmethod
    def create_access_token(user_id: int,email: str):
        expire = datetime.utcnow() + timedelta(minutes=JWT_ACCESS_TOKEN_EXPIRE_MINUTES)
        payload = {"sub": str(user_id),"email": email,"exp": expire}
        return jwt.encode(payload,JWT_SECRET_KEY,algorithm=JWT_ALGORITHM)

    @staticmethod
    def verify_token(token: str):
        try:
            payload = jwt.decode(token,JWT_SECRET_KEY,algorithms=[JWT_ALGORITHM])
            return payload

        except JWTError:
            return None