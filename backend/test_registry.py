from src.services.template_registry import (
    TemplateRegistry
)

print(

    TemplateRegistry.supported_frameworks()

)

print(

    TemplateRegistry.get_framework(

        "FastAPI"

    )

)