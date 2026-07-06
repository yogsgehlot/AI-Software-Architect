from pydantic import BaseModel
from typing import List

class ClarificationQuestion(BaseModel):
    category: str
    question: str
    importance: str

class ClarificationResponse(BaseModel):
    questions: List[ClarificationQuestion]
    requires_clarification: bool