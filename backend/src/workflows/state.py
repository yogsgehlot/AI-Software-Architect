from typing import TypedDict
from src.models.requirement_schema import (RequirementAnalysis)
from src.models.architecture_schema import (ArchitectureDesign)
from src.models.database_schema import (DatabaseDesign)
from src.models.api_schema import (APIDesign)
from src.models.roadmap_schema import (RoadmapDesign)
from src.models.cost_schema import (CostEstimate)
from src.models.architecture_comparison_schema import (ArchitectureComparison)
from src.models.clarification_schema import (ClarificationResponse)
from src.models.review_schema import (ReviewResult)
from src.models.final_review_schema import (FinalReview)
from src.models.engineering_plan_schema import (EngineeringPlan)
from src.models.code_generation_schema import (CodeGenerationBlueprint)
from src.models.generation_result import (GenerationResult)

class ArchitectState(TypedDict):
    requirement: str
    requirement_analysis: RequirementAnalysis
    architecture_design: ArchitectureDesign
    database_design: DatabaseDesign
    api_design: APIDesign
    roadmap_design: RoadmapDesign
    report: str
    diagram_path: str
    cost_estimation: CostEstimate
    architecture_comparison: ArchitectureComparison
    clarification: ClarificationResponse
    retrieved_knowledge: str
    security_review: ReviewResult
    performance_review: ReviewResult
    cost_review: ReviewResult
    final_review: FinalReview
    architecture_revision_count: int
    engineering_plan: EngineeringPlan
    generated_project: CodeGenerationBlueprint
    generated_project_path: str
    generated_zip_path: str
    generation_result: GenerationResult 