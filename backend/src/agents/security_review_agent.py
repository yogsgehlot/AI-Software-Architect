from src.services.llm_service import (LLMService)
from src.models.review_schema import (ReviewResult)
from src.prompts.security_review_prompt import (SECURITY_REVIEW_PROMPT)

class SecurityReviewAgent:
    def review(self,architecture):
        llm = LLMService.get_llm()
        structured_llm = (llm.with_structured_output(ReviewResult))
        prompt = (SECURITY_REVIEW_PROMPT.format(architecture=architecture))
        return structured_llm.invoke(prompt)