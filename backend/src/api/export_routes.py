from pathlib import Path
from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse

router = APIRouter(prefix="/export",tags=["Export"])

@router.get("/download/{project_name}")
def download_project(project_name: str):
    file_path = (Path(__file__).resolve().parent.parent.parent/ "exports"/ "generated_zip"/ f"{project_name}.zip")

    if not file_path.exists():
        raise HTTPException(status_code=404,detail="Project not found.")

    return FileResponse(path=file_path,filename=f"{project_name}.zip",media_type="application/zip")