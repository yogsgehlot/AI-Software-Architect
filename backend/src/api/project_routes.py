from fastapi import (APIRouter,Depends,HTTPException)
from sqlalchemy.orm import Session
from src.database.database import get_db
from src.database.crud import ProjectCRUD
from src.models.request_models import (UpdateProjectRequest)
from src.database.models import (Project)
from fastapi import Query
from fastapi.responses import FileResponse
from src.api.auth_dependency import get_current_user

router = APIRouter(prefix="/projects",tags=["Projects"])

@router.get("")
def get_projects(
    search: str = "",
    page: int = Query(default=1,ge=1),
    limit: int = Query(default=10,ge=1,le=100),
    db: Session = Depends(get_db)
):
    skip = (page - 1) * limit
    
    if search:
        projects = ProjectCRUD.search(db,search,skip,limit)
        total = ProjectCRUD.search_count(db,search)

    else:
        projects = ProjectCRUD.get_all(db,skip,limit)
        total = ProjectCRUD.count(db)

    return {
        "success": True,
        "message": "Projects list retrieved successfully",
        "data": {
            "page": page,
            "limit": limit,
            "total": total,
            "projects": projects
        }
    }

@router.get("/stats")
def get_project_stats(db: Session = Depends(get_db)):
    from src.database.models import Conversation, GenerationJob
    project_count = db.query(Project).filter(Project.is_active == True).count()
    conversation_count = db.query(Conversation).count()
    job_count = db.query(GenerationJob).count()
    return {
        "success": True,
        "message": "Project stats retrieved successfully",
        "data": {
            "projects": project_count,
            "conversations": conversation_count,
            "jobs": job_count,
            "reports": project_count
        }
    }
    
@router.get("/{project_id}")
def get_project(project_id: int,db: Session = Depends(get_db)):
    project = ProjectCRUD.get_by_id(db,project_id)
    if project is None:
        raise HTTPException(status_code=404,detail="Project not found.")

    return {
        "success": True,
        "message": "Project details retrieved successfully",
        "data": {"project": project}
    }


@router.put("/{project_id}")
def update_project(project_id: int,request: UpdateProjectRequest,db: Session = Depends(get_db)):
    project = ProjectCRUD.get_by_id(db,project_id)
    if project is None:
        raise HTTPException(status_code=404,detail="Project not found.")

    if request.name:
        project.name = request.name

    if request.requirement:
        project.requirement = request.requirement

    updated = ProjectCRUD.update(db,project)

    return {
        "success": True,
        "message": "Project updated successfully",
        "data": {"project": updated}
    }
        
@router.delete("/{project_id}")
def delete_project(project_id: int,db: Session = Depends(get_db)):
    project = ProjectCRUD.delete(db,project_id)

    if project is None:
        raise HTTPException(status_code=404,detail="Project not found.")

    return {
        "success": True,
        "message": "Project deleted successfully",
        "data": None
    }

@router.get("/{project_id}/download/report")
def download_report(project_id: int,current_user=Depends(get_current_user),db: Session = Depends(get_db)):
    project = ProjectCRUD.get_by_id(db,project_id)
    if project is None:
        raise HTTPException(status_code=404,detail="Project not found.")
    filepath = f"exports/{project.name}.md"
    
    return FileResponse(path=filepath,filename=f"{project.name}.md",media_type="text/markdown")

@router.get("/{project_id}/download/pdf")
def download_pdf(project_id: int,current_user=Depends(get_current_user),db: Session = Depends(get_db)):
    project = ProjectCRUD.get_by_id(db,project_id)
    if project is None:
        raise HTTPException(status_code=404,detail="Project not found.")
    filepath = f"exports/{project.name}.pdf"

    return FileResponse(path=filepath,filename=f"{project.name}.pdf",media_type="application/pdf")

@router.get("/{project_id}/download/docx")
def download_docx(project_id: int,current_user=Depends(get_current_user),db: Session = Depends(get_db)):
    project = ProjectCRUD.get_by_id(db,project_id)
    if project is None:
        raise HTTPException(status_code=404,detail="Project not found.")

    filepath = f"exports/{project.name}.docx"

    return FileResponse(
        path=filepath,
        filename=f"{project.name}.docx",
        media_type="application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    )

@router.get("/{project_id}/download/project")
def download_project(project_id: int,current_user=Depends(get_current_user),db: Session = Depends(get_db)):
    project = ProjectCRUD.get_by_id(db,project_id)
    if project is None:

        raise HTTPException(status_code=404,detail="Project not found.")

    return FileResponse(
        path=project.project_path,
        filename="generated_project.zip",
        media_type="application/zip"
    )
    
@router.get("/{project_id}/download/zip")
def download_zip(project_id: int,current_user=Depends(get_current_user),db: Session = Depends(get_db)):
    project = ProjectCRUD.get_by_id(db,project_id)
    if project is None:
        raise HTTPException(status_code=404,detail="Project not found.")

    return FileResponse(
        path=project.zip_path,
        filename="project.zip",
        media_type="application/zip"
    )
    
