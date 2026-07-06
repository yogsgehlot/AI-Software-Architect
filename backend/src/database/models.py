from sqlalchemy import (Column,Integer,String,Text,DateTime,JSON,Boolean, ForeignKey)
from sqlalchemy.orm import relationship
from datetime import datetime
from src.database.database import Base

class Project(Base):
    __tablename__ = "projects"
    id = Column(Integer,primary_key=True,index=True)
    name = Column(String(255),nullable=False)
    requirement = Column(Text,nullable=False)
    status = Column(String(50),default="COMPLETED")
    requirement_analysis = Column(JSON)
    clarification = Column(JSON)
    architecture_comparison = Column(JSON)
    architecture_design = Column(JSON)
    security_review = Column(JSON)
    performance_review = Column(JSON)
    cost_review = Column(JSON)
    final_review = Column(JSON)
    database_design = Column(JSON)
    api_design = Column(JSON)
    engineering_plan = Column(JSON)
    roadmap = Column(JSON)
    generated_project = Column(JSON)
    cost_estimation = Column(JSON)
    report = Column(Text)
    diagram_path = Column(String)
    project_path = Column(String)
    zip_path = Column(String)
    user_id = Column(Integer,ForeignKey("users.id"),nullable=True)
    version = Column(Integer,default=1)
    is_active = Column(Boolean,default=True)
    owner = relationship("User",back_populates="projects")
    created_at = Column(DateTime,default=datetime.utcnow)
    updated_at = Column(DateTime,default=datetime.utcnow,onupdate=datetime.utcnow)
    
class User(Base):
    __tablename__ = "users"
    id = Column(Integer,primary_key=True,index=True)
    full_name = Column(String(255),nullable=False)
    email = Column(String(255),unique=True,nullable=False,index=True)
    password_hash  = Column(String(255),nullable=False)
    is_verified = Column(Boolean,default=False)
    is_active = Column(Boolean,default=True)
    is_admin = Column(Boolean,default=False)
    created_at = Column(DateTime,default=datetime.utcnow)
    updated_at = Column(DateTime,default=datetime.utcnow,onupdate=datetime.utcnow)
    projects = relationship("Project",back_populates="owner")