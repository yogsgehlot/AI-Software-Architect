from pydantic import BaseModel
from typing import List


class DatabaseDesign(BaseModel):

    database_type: str

    tables: List[str]

    relationships: List[str]

    indexes: List[str]

    partitioning_strategy: List[str]

    caching_strategy: List[str]