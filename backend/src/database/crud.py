from sqlalchemy.orm import Session
from src.database.models import Project
from src.database.models import User
from sqlalchemy import desc
from src.database.models import (Conversation,Message)
from datetime import datetime, UTC
class ConversationCRUD:

    @staticmethod
    def create(
        db: Session,
        conversation: Conversation
    ):

        db.add(conversation)

        db.commit()

        db.refresh(conversation)

        return conversation
class ProjectCRUD:
    @staticmethod
    def create(db: Session,project: Project):
        db.add(project)
        db.commit()
        db.refresh(project)
        return project
    
    @staticmethod
    def get_by_id(db: Session,project_id: int):
        return (db.query(Project).filter(Project.id == project_id).first())
        
    @staticmethod
    def get_all(db: Session,skip: int = 0,limit: int = 10):
        return (db.query(Project).filter(Project.is_active == True).order_by(desc(Project.created_at)).offset(skip).limit(limit).all())

    @staticmethod
    def update(db: Session,project: Project):
        db.commit()
        db.refresh(project)
        return project
    
    @staticmethod
    def delete(db: Session,project_id: int):
        project = (db.query(Project).filter(Project.id == project_id).first())
        if project is None:
            return None

        project.is_active = False
        db.commit()
        return project
    
    @staticmethod
    def search(db: Session,keyword: str,skip: int = 0,limit: int = 10):
        return (db.query(Project).filter(Project.is_active == True,Project.name.ilike(f"%{keyword}%")).order_by(Project.created_at.desc()).offset(skip).limit(limit).all())
        
    @staticmethod
    def paginate(db: Session,skip: int = 0,limit: int = 10):
        return (db.query(Project).offset(skip).limit(limit).all())
            
    @staticmethod
    def update_generation_status(db: Session,project_id: int,status: str):
        project = (db.query(Project).filter(Project.id == project_id).first())
        if project is None:
            return None

        project.generation_status = status
        db.commit()
        db.refresh(project)
        return project
   
    @staticmethod
    def count(db: Session):
        return (db.query(Project).filter(Project.is_active == True).count())
    
    @staticmethod
    def search_count(db: Session,keyword: str):
        return (db.query(Project).filter(Project.is_active == True,Project.name.ilike(f"%{keyword}%")).count())
    

from src.database.models import User


class UserCRUD:
    @staticmethod
    def create(db,user):
        db.add(user)
        db.commit()
        db.refresh(user)
        return user

    @staticmethod
    def get_by_email(db,email):
        return (db.query(User).filter(User.email == email).first())

    @staticmethod
    def get_by_id(db,user_id):
        return (db.query(User).filter(User.id == user_id).first())
    
class ConversationCRUD:
    @staticmethod
    def create(db: Session,conversation: Conversation):
        db.add(conversation)
        db.commit()
        db.refresh(conversation)
        return conversation
    
    @staticmethod
    def get_by_id(db: Session,conversation_id: int):
        return (db.query(Conversation).filter(Conversation.id == conversation_id).first())
    
    @staticmethod
    def get_project_conversations(db: Session,project_id: int):
        return (db.query(Conversation).filter(Conversation.project_id == project_id).order_by(Conversation.created_at.desc()).all())
    
    @staticmethod
    def delete(db: Session,conversation_id: int):
        conversation = (db.query(Conversation).filter(Conversation.id == conversation_id).first())
        if conversation:
            db.delete(conversation)
            db.commit()

        return conversation
    
class MessageCRUD:
    @staticmethod
    def create(db: Session,message: Message):
        db.add(message)
        db.commit()
        db.refresh(message)

        return message
    
    @staticmethod
    def get_conversation_messages(db: Session,conversation_id: int):
        return (db.query(Message).filter(Message.conversation_id == conversation_id).order_by(Message.created_at.asc()).all())
    
    @staticmethod
    def delete(db: Session,message_id: int):
        message = (db.query(Message).filter(Message.id == message_id).first())

        if message:
            db.delete(message)
            db.commit()

        return message

class GenerationJobCRUD:
    @staticmethod
    def create(db,job):
        db.add(job)
        db.commit()
        db.refresh(job)
        return job
    
    @staticmethod
    def update_progress(db,job,progress,step,status=None):
        job.progress = progress
        job.current_step = step
        if status:
            job.status = status

        db.commit()
        db.refresh(job)
        return job
    
    @staticmethod
    def complete(db,job):
        job.progress = 100
        job.status = "COMPLETED"
        job.completed_at = datetime.now(UTC)
        db.commit()
        return job

    @staticmethod
    def failed(db,job,error):
        job.status = "FAILED"
        job.error = error
        job.completed_at = datetime.now(UTC)
        db.commit()
    
    @staticmethod
    def get_by_id(db,job_id):
        return (db.query(GenerationJob).filter(GenerationJob.id == job_id).first())
    
    @staticmethod
    def get_all(db):
        return (db.query(GenerationJob).order_by(GenerationJob.started_at.desc()).all())
    
    @staticmethod
    def delete(db,job_id):
        job = (db.query(GenerationJob).filter(GenerationJob.id == job_id).first())
        if job:
            db.delete(job)
            db.commit()
        return job