from pydantic import BaseModel
from typing import List


class CostEstimate(BaseModel):

    estimated_duration: str

    recommended_team_size: int

    recommended_roles: List[str]

    development_cost_usd: float

    monthly_infrastructure_cost_usd: float

    maintenance_cost_per_month_usd: float

    risk_factor: str

    assumptions: List[str]