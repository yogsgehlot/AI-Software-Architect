from src.services.llm_service import (
    LLMService
)

from src.models.cost_schema import (
    CostEstimate
)

from src.prompts.cost_prompt import (
    COST_PROMPT
)


class CostEstimationAgent:

    def estimate(
        self,
        architecture,
        roadmap
    ):

        llm = LLMService.get_llm()

        structured_llm = (
            llm.with_structured_output(
                CostEstimate
            )
        )

        prompt = COST_PROMPT.format(
            architecture=architecture,
            roadmap=roadmap
        )

        return structured_llm.invoke(
            prompt
        )