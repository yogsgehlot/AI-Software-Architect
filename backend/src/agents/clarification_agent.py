from src.services.llm_service import (LLMService)
from src.models.clarification_schema import (ClarificationResponse)
from src.prompts.clarification_prompt import (CLARIFICATION_PROMPT)


class ClarificationAgent:
    def generate_questions(self,requirement_analysis):
        llm = LLMService.get_llm()
        structured_llm = (llm.with_structured_output(ClarificationResponse))
        prompt = (CLARIFICATION_PROMPT.format(requirement_analysis=requirement_analysis))
        return structured_llm.invoke(prompt)