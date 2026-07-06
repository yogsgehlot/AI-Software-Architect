from pathlib import Path
from jinja2 import (Environment,FileSystemLoader)

class TemplateService:
    _environment = None
    @classmethod
    def get_environment(cls):
        if cls._environment is None:
            template_directory = (Path(__file__).resolve().parent.parent/ "templates")
            cls._environment = Environment(
                loader=FileSystemLoader(template_directory),
                trim_blocks=True,
                lstrip_blocks=True
            )
        return cls._environment

    @classmethod
    def render(cls,template_name,context):
        environment = (cls.get_environment())
        template = (environment.get_template(template_name))
        return template.render(context)