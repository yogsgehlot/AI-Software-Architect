from src.services.llm_service import (LLMService)
from src.models.engineering_plan_schema import (EngineeringPlan)
from src.prompts.engineering_plan_prompt import (ENGINEERING_PLAN_PROMPT)

class EngineeringPlanningAgent:
    def generate_plan(self,architecture,database,api_design):
        llm = LLMService.get_llm()
        structured_llm = (llm.with_structured_output(EngineeringPlan))
        prompt = (ENGINEERING_PLAN_PROMPT.format(architecture=architecture,database=database,api_design=api_design))
        return structured_llm.invoke(prompt)