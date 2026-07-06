from src.services.llm_service import (
    LLMService
)

from src.prompts.report_prompt import (
    REPORT_PROMPT
)


class ReportAgent:

    def generate_report(
        self,
        requirement_analysis,
        architecture_design,
        database_design,
        api_design,
        roadmap_design
    ):

        llm = LLMService.get_llm()

        prompt = REPORT_PROMPT.format(
            requirement_analysis=requirement_analysis,
            architecture_design=architecture_design,
            database_design=database_design,
            api_design=api_design,
            roadmap_design=roadmap_design
        )

        response = llm.invoke(
            prompt
        )

        return response.content