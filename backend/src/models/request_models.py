from pydantic import BaseModel
from typing import Optional
from pydantic import EmailStr

class RequirementRequest(BaseModel):
    requirement: str

class UpdateProjectRequest(BaseModel):
    name: Optional[str] = None
    requirement: Optional[str] = None
    
class RegisterRequest(BaseModel):
    full_name: str
    email: EmailStr
    password: str

class LoginRequest(BaseModel):
    email: EmailStr
    password: str
    
class MessageRequest(BaseModel):
    content: str