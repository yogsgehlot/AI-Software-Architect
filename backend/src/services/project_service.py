import json
from sqlalchemy.orm import Session
from src.database.models import Project
from src.database.crud import ProjectCRUD

class ProjectService:
    @staticmethod
    def save_generation(db: Session,requirement: str,workflow_result: dict):
        try:
            project = Project(
                name=workflow_result["generated_project"].project_name,
                requirement=requirement,
                requirement_analysis=workflow_result.get("requirement_analysis").model_dump(),
                clarification=workflow_result.get("clarification").model_dump()
                if workflow_result.get("clarification")
                else None,
                
                architecture_comparison=workflow_result.get("architecture_comparison").model_dump()
                if workflow_result.get("architecture_comparison")
                else None,

                architecture_design=workflow_result.get("architecture_design").model_dump(),
                security_review=workflow_result.get("security_review").model_dump()
                if workflow_result.get("security_review")
                else None,

                performance_review=workflow_result.get("performance_review").model_dump()
                if workflow_result.get("performance_review")
                else None,

                cost_review=workflow_result.get("cost_review").model_dump()
                if workflow_result.get("cost_review")
                else None,

                final_review=workflow_result.get("final_review").model_dump()
                if workflow_result.get("final_review")
                else None,

                database_design=workflow_result.get("database_design").model_dump(),
                api_design=workflow_result.get("api_design").model_dump(),
                engineering_plan=workflow_result.get("engineering_plan").model_dump(),
                roadmap=workflow_result.get("roadmap_design").model_dump(),
                generated_project=workflow_result.get("generated_project").model_dump(),

                cost_estimation=workflow_result.get("cost_estimation").model_dump()
                if workflow_result.get("cost_estimation")
                else None,

                report=workflow_result.get("report"),
                diagram_path=workflow_result.get("diagram_path"),
                project_path=workflow_result.get("generated_project_path"),
                zip_path=workflow_result.get("generated_zip_path"),
                generation_status="COMPLETED"
            )
            return ProjectCRUD.create(db,project)
            
        except Exception as e:
            project = Project(name="Generation Failed",requirement=requirement,generation_status="FAILED")
            ProjectCRUD.create(db,project)
            raise e
            