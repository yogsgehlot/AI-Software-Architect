from src.services.llm_service import (LLMService)
from src.models.final_review_schema import (FinalReview)

class FinalReviewAgent:
    def review(self,architecture,security_review,performance_review,cost_review):
        llm = LLMService.get_llm()
        structured_llm = (llm.with_structured_output(FinalReview))
        prompt = f"""
                Architecture:

                {architecture}

                Security Review:

                {security_review}

                Performance Review:

                {performance_review}

                Cost Review:

                {cost_review}

                Make final approval decision.
                """

        return structured_llm.invoke(prompt)