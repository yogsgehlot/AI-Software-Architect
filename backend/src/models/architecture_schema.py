from pydantic import BaseModel
from typing import List


class ArchitectureDesign(BaseModel):

    architecture_style: str

    services: List[str]

    databases: List[str]

    cache_layers: List[str]

    message_brokers: List[str]

    communication_patterns: List[str]

    external_integrations: List[str]

    scalability_strategy: List[str]

    security_considerations: List[str]