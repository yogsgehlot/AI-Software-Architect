from src.services.llm_service import (LLMService)
from src.models.review_schema import (ReviewResult)
from src.prompts.performance_review_prompt import (PERFORMANCE_REVIEW_PROMPT)

class PerformanceReviewAgent:
    def review(self,architecture):
        llm = LLMService.get_llm()
        structured_llm = (llm.with_structured_output(ReviewResult))
        prompt = (PERFORMANCE_REVIEW_PROMPT.format(architecture=architecture))
        return structured_llm.invoke(prompt)