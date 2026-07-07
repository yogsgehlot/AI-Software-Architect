from fastapi import APIRouter, Depends
from src.models.request_models import (RequirementRequest)
from src.agents.requirement_agent import (RequirementAgent)
from src.agents.architecture_agent import (ArchitectureAgent)
from src.workflows.architect_graph import (graph)
from pydantic import BaseModel
from src.services.export_service import (ExportService)
from sqlalchemy.orm import Session
from src.database.database import get_db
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


@router.post("/generate-system")
def generate_system(request: ArchitectRequest,db: Session = Depends(get_db)):
    job = JobService.start(db)
    try:
        JobService.update(db=db,job=job,progress=5,step="Initializing AI Workflow")
        result = graph.invoke({"requirement": request.requirement,"architecture_revision_count": 0})
        JobService.update(db=db,job=job,progress=90,step="Saving Generated Project")
        project = ProjectService.save_generation(db,request.requirement,result)
        job.project_id = project.id
        db.commit()
        db.refresh(job)
        JobService.complete(db,job)
        return {
            "success": True,
            "job_id": job.id,
            "project_id": project.id,
            "project_name": project.name,
            "generation_status": project.generation_status,
            "requirement_analysis": result.get("requirement_analysis"),
            "architecture": result.get("architecture_design"),
            "database": result.get("database_design"),
            "api_contracts": result.get("api_design"),
            "engineering_plan": result.get("engineering_plan"),
            "roadmap": result.get("roadmap_design"),
            "cost_estimation": result.get("cost_estimation"),
            "diagram": result.get("diagram_path"),
            "report": result.get("report"),
            "downloads": {"project": result.get("generated_project_path"),"zip": result.get("generated_zip_path")
            }
        }
    except Exception as e:
        JobService.fail(db,job,str(e))
        raise HTTPException(status_code=500,detail=str(e))

@router.post("/generate-report")
def generate_report(request: ArchitectRequest):
    result = graph.invoke({"requirement": request.requirement,"architecture_revision_count": 0})
    report = result["report"]
    markdown = ExportService.save_markdown(report,"architecture_report")
    pdf = ExportService.save_pdf(report,"architecture_report")
    docx = ExportService.save_docx(report,"architecture_report")
    return {
        "success": True,
        "report": report,
        "downloads": {
            "markdown": str(markdown),
            "pdf": str(pdf),
            "docx": str(docx)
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