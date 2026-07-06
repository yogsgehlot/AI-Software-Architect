from src.services.llm_service import (
    LLMService
)

from src.models.architecture_comparison_schema import (
    ArchitectureComparison
)

from src.prompts.architecture_comparison_prompt import (
    ARCHITECTURE_COMPARISON_PROMPT
)


class ArchitectureComparisonAgent:

    def compare(
        self,
        requirement_analysis
    ):

        llm = LLMService.get_llm()

        structured_llm = (
            llm.with_structured_output(
                ArchitectureComparison
            )
        )

        prompt = (
            ARCHITECTURE_COMPARISON_PROMPT.format(
                requirement_analysis=requirement_analysis
            )
        )

        return structured_llm.invoke(
            prompt
        )