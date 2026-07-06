from src.services.llm_service import (LLMService)
from src.models.code_generation_schema import (CodeGenerationBlueprint)
from src.prompts.code_generation_prompt import (CODE_GENERATION_PROMPT)

class CodeGenerationAgent:
    def generate_blueprint(self,architecture,database,api_design,engineering_plan):
        llm = LLMService.get_llm()
        structured_llm = (llm.with_structured_output(CodeGenerationBlueprint))
        prompt = (
            CODE_GENERATION_PROMPT.format(
                architecture=architecture,
                database=database,
                api=api_design,
                engineering_plan=engineering_plan
            )
        )
        result = structured_llm.invoke(prompt)
        return result