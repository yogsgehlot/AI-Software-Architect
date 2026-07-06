from pydantic import BaseModel
from typing import List


class RequirementAnalysis(BaseModel):
    project_name: str

    project_summary: str

    actors: List[str]

    functional_requirements: List[str]

    non_functional_requirements: List[str]

    assumptions: List[str]

    integrations: List[str]

    risks: List[str]

    missing_information: List[str]

    complexity: str
    
    confidence_score: float