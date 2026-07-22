from datetime import (datetime,timedelta)
from jose import (jwt,JWTError)
from src.config.settings import (JWT_SECRET_KEY,JWT_ALGORITHM,JWT_ACCESS_TOKEN_EXPIRE_MINUTES)

class JWTService:
    BLACKLIST = set()

    @staticmethod
    def create_access_token(user_id: int,email: str):
        expire = datetime.utcnow() + timedelta(minutes=JWT_ACCESS_TOKEN_EXPIRE_MINUTES)
        payload = {"sub": str(user_id),"email": email,"exp": expire, "type": "access"}
        return jwt.encode(payload,JWT_SECRET_KEY,algorithm=JWT_ALGORITHM)

    @staticmethod
    def create_refresh_token(user_id: int,email: str):
        expire = datetime.utcnow() + timedelta(days=7)
        payload = {"sub": str(user_id),"email": email,"exp": expire, "type": "refresh"}
        return jwt.encode(payload,JWT_SECRET_KEY,algorithm=JWT_ALGORITHM)

    @staticmethod
    def verify_token(token: str):
        if token in JWTService.BLACKLIST:
            return None
        try:
            payload = jwt.decode(token,JWT_SECRET_KEY,algorithms=[JWT_ALGORITHM])
            return payload

        except JWTError:
            return None

    @staticmethod
    def blacklist_token(token: str):
        JWTService.BLACKLIST.add(token)

    @staticmethod
    def is_token_blacklisted(token: str) -> bool:
        return token in JWTService.BLACKLIST