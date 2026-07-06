from pydantic import BaseModel
from typing import List

class FinalReview(BaseModel):
    approved: bool
    summary: str
    critical_issues: List[str]
    final_recommendations: List[str]