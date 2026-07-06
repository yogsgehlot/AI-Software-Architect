from src.services.llm_service import (
    LLMService
)

from src.models.database_schema import (
    DatabaseDesign
)

from src.prompts.database_prompt import (
    DATABASE_PROMPT
)


class DatabaseAgent:

    def generate_database_design(
        self,
        architecture
    ):

        llm = LLMService.get_llm()

        structured_llm = (
            llm.with_structured_output(
                DatabaseDesign
            )
        )

        prompt = DATABASE_PROMPT.format(
            architecture=architecture
        )

        result = structured_llm.invoke(
            prompt
        )

        return result