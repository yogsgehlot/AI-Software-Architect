from pydantic import BaseModel

class ProjectCreate(BaseModel):
    name: str
    requirement: str
    architecture: str
    database_design: str
    api_design: str
    roadmap: str
    report: str
    diagram: str

class ProjectResponse(ProjectCreate):
    id: int
    class Config:
        from_attributes = True