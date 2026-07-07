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
    conversations = relationship("Conversation",backref="project",cascade="all, delete-orphan")
    generation_jobs = relationship("GenerationJob",backref="project",cascade="all, delete-orphan")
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

class Conversation(Base):
    __tablename__ = "conversations"
    id = Column(Integer,primary_key=True,index=True)
    project_id = Column(Integer,ForeignKey("projects.id"),nullable=False)
    title = Column(String(255),default="New Conversation")
    created_at = Column(DateTime,default=datetime.utcnow)
    updated_at = Column(DateTime,default=datetime.utcnow,onupdate=datetime.utcnow)
    messages = relationship("Message",back_populates="conversation",cascade="all, delete-orphan")
    summary = Column(Text,nullable=True)
    summary_updated_at = Column(DateTime,nullable=True)
    
class Message(Base):
    __tablename__ = "messages"
    id = Column(Integer,primary_key=True,index=True)
    conversation_id = Column(Integer,ForeignKey("conversations.id"),nullable=False)
    role = Column(String(20),nullable=False)
    content = Column(Text,nullable=False)
    # token_count = Column(Integer, nullable=True)
    # response_time_ms = Column(Integer, nullable=True)
    # model_name = Column(String(100), nullable=True)
    # metadata = Column(JSON, nullable=True)
    created_at = Column(DateTime,default=datetime.utcnow)
    conversation = relationship("Conversation",back_populates="messages")

class GenerationJob(Base):
    __tablename__ = "generation_jobs"
    id = Column(Integer,primary_key=True,index=True)
    project_id = Column(Integer,ForeignKey("projects.id"),nullable=True)
    status = Column(String(50),default="PENDING")
    current_step = Column(String(255),nullable=True)
    progress = Column(Integer,default=0)
    started_at = Column(DateTime,default=datetime.utcnow)
    completed_at = Column(DateTime,nullable=True)
    error = Column(Text,nullable=True)