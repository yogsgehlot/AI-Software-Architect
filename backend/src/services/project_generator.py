from pathlib import Path
import shutil

from src.services.template_service import (TemplateService)
from src.services.template_registry import (TemplateRegistry)

class ProjectGenerator:
    def __init__(self):
        self.export_root = (Path(__file__).resolve().parent.parent.parent/ "exports"/ "generated_projects")
        self.export_root.mkdir(parents=True,exist_ok=True)

    def generate(self,blueprint):
        project_path = (self.export_root/ blueprint.project_name.replace(" ","_"))
        if project_path.exists():
            shutil.rmtree(project_path)

        project_path.mkdir(parents=True)
        framework = (blueprint.configuration.backend_framework)
        framework_definition = (TemplateRegistry.get_framework(framework))
        if framework_definition is None:
            print(f"Warning: framework '{framework}' is not supported. Falling back to 'FastAPI'.")
            framework = "FastAPI"
            framework_definition = TemplateRegistry.get_framework(framework)
        self._generate_framework_files(blueprint,project_path,framework_definition)
        return project_path
    
    def _generate_framework_files(self,blueprint,project_path,framework_definition):
        context = blueprint.model_dump()
        base_folder = (framework_definition["base_folder"])
        for template in framework_definition["templates"]:
            filename = (template.split("/")[-1].replace(".j2", ""))
            output_file = (project_path/ base_folder/ filename)
            output_file.parent.mkdir(parents=True,exist_ok=True)
            content = (TemplateService.render(template,context))
            output_file.write_text(content,encoding="utf-8")
            print(f"Generated: {output_file}")
            
    def _generate_files(self,blueprint,project_path):
        context = blueprint.model_dump()
        for file in blueprint.files:
            output_path = (project_path/ file.path)
            output_path.parent.mkdir(parents=True,exist_ok=True)
            content = (TemplateService.render(file.template_name,context))
            output_path.write_text(content,encoding="utf-8")
            print(f"Generated: {output_path}")

    def clean_old_projects(self):
        if self.export_root.exists():
            shutil.rmtree(self.export_root)

        self.export_root.mkdir(parents=True,exist_ok=True)
        
    def list_generated_projects(self):
        return [folder.name for folder in self.export_root.iterdir() if folder.is_dir()]

    def project_exists(self,project_name):
        return (self.export_root / project_name).exists()