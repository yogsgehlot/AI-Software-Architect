from pydantic import BaseModel
from typing import List


class APIEndpoint(BaseModel):

    service_name: str

    endpoint: str

    method: str

    purpose: str

    request_fields: List[str]

    response_fields: List[str]


class APIDesign(BaseModel):

    endpoints: List[APIEndpoint]