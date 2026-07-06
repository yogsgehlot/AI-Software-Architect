from pydantic import BaseModel
from typing import List

class ReviewResult(BaseModel):
    status: str
    strengths: List[str]
    weaknesses: List[str]
    recommendations: List[str]