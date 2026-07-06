from pydantic import BaseModel, Field
from typing import List, Optional


# -----------------------------
# Project Modules
# -----------------------------

class ProjectModule(BaseModel):

    name: str

    description: str


# -----------------------------
# Configuration
# -----------------------------

class ProjectConfiguration(BaseModel):

    backend_framework: str

    frontend_framework: Optional[str] = None

    mobile_framework: Optional[str] = None

    database: str

    authentication: str

    cache: Optional[str] = None

    message_queue: Optional[str] = None

    deployment_target: Optional[str] = None


# -----------------------------
# Dependencies
# -----------------------------

class Dependency(BaseModel):

    package: str

    version: Optional[str] = None

    description: str


# -----------------------------
# Environment Variables
# -----------------------------

class EnvironmentVariable(BaseModel):

    name: str

    value: str

    description: str


# -----------------------------
# External Services
# -----------------------------

class ExternalService(BaseModel):

    name: str

    purpose: str


# -----------------------------
# Folder Structure
# -----------------------------

class FolderStructure(BaseModel):

    path: str

    description: str


# -----------------------------
# Generated Files
# -----------------------------

class GeneratedFile(BaseModel):

    path: str

    template_name: str

    description: str


# -----------------------------
# Build Commands
# -----------------------------

class BuildCommand(BaseModel):

    command: str

    description: str


# -----------------------------
# Main Blueprint
# -----------------------------

class CodeGenerationBlueprint(BaseModel):

    project_name: str

    description: str

    configuration: ProjectConfiguration

    modules: List[ProjectModule]

    dependencies: List[Dependency]

    environment_variables: List[EnvironmentVariable]

    external_services: List[ExternalService]

    folder_structure: List[FolderStructure]

    files: List[GeneratedFile]

    build_commands: List[BuildCommand]