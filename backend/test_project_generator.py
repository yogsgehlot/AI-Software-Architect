from src.models.code_generation_schema import (

    CodeGenerationBlueprint,

    ProjectConfiguration,

    ProjectModule,

    GeneratedFile

)

from src.services.project_generator import (

    ProjectGenerator

)


blueprint = CodeGenerationBlueprint(

    project_name="Food Delivery",

    description="Demo",

    configuration=ProjectConfiguration(

        backend_framework="FastAPI",

        frontend_framework="Next.js",

        database="PostgreSQL",

        authentication="JWT",

        cache="Redis",

        message_queue="RabbitMQ",

        deployment_target="Docker"

    ),

    modules=[

        ProjectModule(

            name="Users",

            description="Users"

        ),

        ProjectModule(

            name="Orders",

            description="Orders"

        )

    ],

    files=[

        GeneratedFile(

            path="backend/main.py",

            template_name="fastapi/main.py.j2",

            description="FastAPI Main"

        ),

        GeneratedFile(

            path="backend/requirements.txt",

            template_name="fastapi/requirements.txt.j2",

            description="Requirements"

        ),

        GeneratedFile(

            path="backend/Dockerfile",

            template_name="fastapi/Dockerfile.j2",

            description="Docker"

        )

    ],

    dependencies=[],

    environment_variables=[],

    external_services=[],

    folder_structure=[],

    build_commands=[]

)

generator = ProjectGenerator()

path = generator.generate(

    blueprint

)

print(path)