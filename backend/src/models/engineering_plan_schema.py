from pydantic import BaseModel
from typing import List

class Task(BaseModel):
    title: str
    estimated_hours: int

class UserStory(BaseModel):
    title: str
    description: str
    tasks: List[Task]

class Epic(BaseModel):
    name: str
    stories: List[UserStory]

class Sprint(BaseModel):
    sprint_name: str
    duration_weeks: int
    stories: List[str]

class EngineeringPlan(BaseModel):
    epics: List[Epic]
    sprints: List[Sprint]