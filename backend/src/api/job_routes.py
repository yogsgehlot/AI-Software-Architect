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
        "id": job.id,
        "status": job.status,
        "progress": job.progress,
        "current_step": job.current_step,
        "started_at": job.started_at,
        "completed_at": job.completed_at,
        "error": job.error
    }

@router.get("")
def list_jobs(current_user=Depends(get_current_user),db: Session = Depends(get_db)):
    jobs = JobService.list(db)
    return {
        "count": len(jobs),
        "jobs": jobs
    }
    
@router.delete("/{job_id}")
def delete_job(job_id: int,current_user=Depends(get_current_user),db: Session = Depends(get_db)):
    job = JobService.delete(db,job_id)
    if job is None:
        raise HTTPException(status_code=404,detail="Job not found.")
    return {
        "success": True,
        "message": "Job deleted."
    }
    
