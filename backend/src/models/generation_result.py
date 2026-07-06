from pydantic import BaseModel

class GenerationResult(BaseModel):
    project_path: str
    zip_path: str
    markdown_path: str
    json_path: str