from fastapi import (APIRouter,Depends,HTTPException)
from sqlalchemy.orm import Session
from src.database.database import get_db
from src.services.job_service import (JobService)
from src.api.auth_dependency import (get_current_user)

router = APIRouter(prefix="/jobs",tags=["Jobs"])

@router.get("/{job_id}")
def get_job(job_id: int,current_user=Depends(get_current_user),db: Session = Depends(get_db)):
    job = JobService.get(db,job_id)
    if job is None:
        raise HTTPException(status_code=404,detail="Job not found.")

    return {
        "success": True,
        "message": "Job status retrieved successfully",
        "data": {
            "id": job.id,
            "status": job.status,
            "progress": job.progress,
            "current_step": job.current_step,
            "project_id": job.project_id,
            "started_at": str(job.started_at) if job.started_at else None,
            "completed_at": str(job.completed_at) if job.completed_at else None,
            "error_message": job.error
        }
    }

@router.get("")
def list_jobs(current_user=Depends(get_current_user),db: Session = Depends(get_db)):
    jobs = JobService.list(db)
    return {
        "success": True,
        "message": "Jobs list retrieved successfully",
        "data": {
            "count": len(jobs),
            "jobs": jobs
        }
    }
    
@router.delete("/{job_id}")
def delete_job(job_id: int,current_user=Depends(get_current_user),db: Session = Depends(get_db)):
    job = JobService.delete(db,job_id)
    if job is None:
        raise HTTPException(status_code=404,detail="Job not found.")
    return {
        "success": True,
        "message": "Job deleted successfully.",
        "data": None
    }
    
