from src.services.template_service import (
    TemplateService
)

context = {

    "project_name":"Food Delivery",

    "modules":[

        {

            "name":"Users"

        },

        {

            "name":"Orders"

        }

    ],

    "configuration":{

        "backend_framework":"FastAPI",

        "database":"PostgreSQL",

        "authentication":"JWT",

        "cache":"Redis",

        "message_queue":"RabbitMQ"

    }

}

print(

    TemplateService.render(

        "fastapi/main.py.j2",

        context

    )

)