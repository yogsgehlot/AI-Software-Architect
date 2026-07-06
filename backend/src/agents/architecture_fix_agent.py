from src.services.llm_service import (LLMService)
from src.models.architecture_schema import (ArchitectureDesign)
from src.prompts.architecture_fix_prompt import (ARCHITECTURE_FIX_PROMPT)

class ArchitectureFixAgent:
    def improve_architecture(self,architecture,security_review,performance_review,cost_review,final_review):
        llm = LLMService.get_llm()
        structured_llm = (llm.with_structured_output(ArchitectureDesign))

        prompt = (
            ARCHITECTURE_FIX_PROMPT.format(
                architecture=architecture,
                security_review=security_review,
                performance_review=performance_review,
                cost_review=cost_review,
                final_review=final_review
            )
        )

        return structured_llm.invoke(prompt)