from fastapi import APIRouter, Depends, BackgroundTasks
from src.models.request_models import (RequirementRequest)
from src.agents.requirement_agent import (RequirementAgent)
from src.agents.architecture_agent import (ArchitectureAgent)
from src.workflows.architect_graph import (graph)
from pydantic import BaseModel
from src.services.export_service import (ExportService)
from sqlalchemy.orm import Session
from src.database.database import get_db, SessionLocal
from src.services.project_service import (ProjectService)

router = APIRouter()

class ArchitectRequest(BaseModel):
    requirement: str

@router.post("/analyze")
def analyze_requirement(request: RequirementRequest):
    agent = RequirementAgent()
    return agent.analyze(request.requirement)

from fastapi import Depends, HTTPException
from sqlalchemy.orm import Session

from src.database.database import get_db
from src.services.project_service import ProjectService
from src.services.job_service import JobService
from src.workflows.architect_graph import graph
from src.database.models import GenerationJob


def _run_generation(job_id: int, requirement: str):
    """Background task: runs the full AI pipeline and saves the project."""
    db = SessionLocal()
    try:
        job = db.query(GenerationJob).filter(GenerationJob.id == job_id).first()
        JobService.update(db=db, job=job, progress=10, step="Analyzing Requirements")
        result = graph.invoke({"requirement": requirement, "architecture_revision_count": 0})
        JobService.update(db=db, job=job, progress=90, step="Saving Generated Project")
        project = ProjectService.save_generation(db, requirement, result)
        job.project_id = project.id
        db.commit()
        db.refresh(job)
        JobService.complete(db, job)
    except Exception as e:
        import traceback
        traceback.print_exc()
        try:
            job = db.query(GenerationJob).filter(GenerationJob.id == job_id).first()
            if job:
                JobService.fail(db, job, str(e))
        except Exception:
            pass
    finally:
        db.close()


@router.post("/generate-system")
def generate_system(request: ArchitectRequest, background_tasks: BackgroundTasks, db: Session = Depends(get_db)):
    job = JobService.start(db)
    background_tasks.add_task(_run_generation, job.id, request.requirement)
    return {
        "success": True,
        "message": "Generation started. Poll /jobs/{job_id} for progress.",
        "data": {
            "job_id": job.id,
            "status": "processing"
        }
    }

@router.post("/generate-report")
def generate_report(request: ArchitectRequest):
    result = graph.invoke({"requirement": request.requirement,"architecture_revision_count": 0})
    report = result["report"]
    markdown = ExportService.save_markdown(report,"architecture_report")
    pdf = ExportService.save_pdf(report,"architecture_report")
    docx = ExportService.save_docx(report,"architecture_report")
    return {
        "success": True,
        "message": "Report generated successfully.",
        "data": {
            "report": report,
            "downloads": {
                "markdown": str(markdown),
                "pdf": str(pdf),
                "docx": str(docx)
            }
        }
    }
        
@router.post("/architecture")
def generate_architecture():
    sample_requirement = {
        "project_name": "Food Delivery Platform",
        "actors": [
            "Customer",
            "Restaurant",
            "Delivery Partner",
            "Admin"
        ],
        "functional_requirements": [
            "Place Order",
            "Track Order",
            "Manage Menu"
        ],
        "complexity": "High"
    }

    agent = ArchitectureAgent()

    return agent.generate_architecture(
        sample_requirement
    )

from src.agents.database_agent import (
    DatabaseAgent
)
@router.post("/database")
def generate_database():

    architecture = {
        "architecture_style": "Microservices",
        "services": [
            "User Service",
            "Order Service",
            "Payment Service"
        ]
    }

    agent = DatabaseAgent()

    return agent.generate_database_design(
        architecture
    )

from src.agents.api_contract_agent import (
    APIContractAgent
)
@router.post("/api-contracts")
def generate_api_contracts():

    architecture = {
        "services": [
            "User Service",
            "Order Service",
            "Payment Service"
        ]
    }

    database = {
        "tables": [
            "users",
            "orders",
            "payments"
        ]
    }

    agent = APIContractAgent()

    return agent.generate_api_contracts(
        architecture,
        database
    )
    
    
from src.services.diagram_service import (
    DiagramService
)

@router.post("/generate-diagram")
def generate_diagram():

    DiagramService.generate_architecture_diagram()

    return {
        "status": "success"
    }
    
from src.services.llm_service import (
    LLMService )
@router.get("/test-gemini")
def test_gemini():

    llm = LLMService.get_llm()

    response = llm.invoke(
        "hello"
    )

    return {
        "response":
        response.content
    }