from sqlalchemy.orm import Session
from src.database.models import Project
from src.database.models import User
from sqlalchemy import desc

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