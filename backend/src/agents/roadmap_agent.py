from src.services.llm_service import (
    LLMService
)

from src.models.roadmap_schema import (
    RoadmapDesign
)

from src.prompts.roadmap_prompt import (
    ROADMAP_PROMPT
)


class RoadmapAgent:

    def generate_roadmap(
        self,
        architecture,
        database,
        apis
    ):

        llm = LLMService.get_llm()

        structured_llm = (
            llm.with_structured_output(
                RoadmapDesign
            )
        )

        prompt = ROADMAP_PROMPT.format(
            architecture=architecture,
            database=database,
            apis=apis
        )

        return structured_llm.invoke(
            prompt
        )