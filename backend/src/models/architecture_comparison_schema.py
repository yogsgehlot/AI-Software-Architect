from pydantic import BaseModel
from typing import List


class ArchitectureOption(BaseModel):

    architecture_name: str

    pros: List[str]

    cons: List[str]

    scalability: str

    complexity: str

    estimated_cost: str

    recommended_for: str


class ArchitectureComparison(BaseModel):

    options: List[ArchitectureOption]

    final_recommendation: str

    recommendation_reason: str