from src.services.llm_service import (LLMService)
from src.models.architecture_schema import (ArchitectureDesign)
from src.prompts.architecture_prompt import (ARCHITECTURE_PROMPT)

class ArchitectureAgent:
    def generate_architecture(self,requirement_analysis,architecture_comparison,retrieved_knowledge):
        llm = LLMService.get_llm()
        structured_llm = (llm.with_structured_output(ArchitectureDesign))

        prompt = (
            ARCHITECTURE_PROMPT.format(
                requirement_analysis=requirement_analysis,
                architecture_comparison=architecture_comparison,
                retrieved_knowledge=retrieved_knowledge
            )
        )

        result = structured_llm.invoke(prompt)
        return result