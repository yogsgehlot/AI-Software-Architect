from src.services.diagram_service import (
    DiagramService
)


class DiagramAgent:

    def generate(
        self,
        architecture_design
    ):

        path = (
            DiagramService
            .generate_dynamic_architecture(
                architecture_design
            )
        )

        return path