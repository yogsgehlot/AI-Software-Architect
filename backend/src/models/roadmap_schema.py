from pydantic import BaseModel
from typing import List


class Sprint(BaseModel):

    sprint_name: str

    duration: str

    objectives: List[str]

    tasks: List[str]


class RoadmapDesign(BaseModel):

    estimated_duration: str

    team_size: int

    recommended_roles: List[str]

    sprints: List[Sprint]

    risks: List[str]