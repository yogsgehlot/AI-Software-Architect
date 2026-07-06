from src.services.llm_service import (
    LLMService
)

from src.models.requirement_schema import (
    RequirementAnalysis
)

from src.services.validation_service import (
    validate_requirement
)

from src.prompts.requirement_prompt import (
    REQUIREMENT_ANALYSIS_PROMPT
)


class RequirementAgent:

    def analyze(self, requirement: str):

        validate_requirement(
            requirement
        )

        llm = LLMService.get_llm()

        structured_llm = (
            llm.with_structured_output(
                RequirementAnalysis
            )
        )

        prompt = (
            REQUIREMENT_ANALYSIS_PROMPT.format(
                requirement=requirement
            )
        )

        result = structured_llm.invoke(
            prompt
        )

        return result