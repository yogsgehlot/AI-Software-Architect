from diagrams import Diagram
from diagrams.generic.blank import Blank


class DiagramService:

    @staticmethod
    def generate_dynamic_architecture(
        architecture
    ):

        filename = (
            "exports/dynamic_architecture"
        )

        with Diagram(
            "Architecture",
            filename=filename,
            show=False
        ):

            nodes = []

            for service in architecture[
                "services"
            ]:

                node = Blank(
                    service
                )

                nodes.append(
                    node
                )

            if len(nodes) > 1:

                for i in range(
                    len(nodes) - 1
                ):

                    nodes[i] >> nodes[i + 1]

        return (
            filename + ".png"
        )