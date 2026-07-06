from src.services.llm_service import (
    LLMService
)

from src.models.api_schema import (
    APIDesign
)

from src.prompts.api_prompt import (
    API_PROMPT
)


class APIContractAgent:

    def generate_api_contracts(
        self,
        architecture,
        database
    ):

        llm = LLMService.get_llm()

        structured_llm = (
            llm.with_structured_output(
                APIDesign
            )
        )

        prompt = API_PROMPT.format(
            architecture=architecture,
            database=database
        )

        result = structured_llm.invoke(
            prompt
        )

        return result