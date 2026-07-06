from langchain_google_genai import ChatGoogleGenerativeAI
from src.config.settings import GEMINI_API_KEY


class LLMService:
    _llm = None
    @classmethod
    def get_llm(cls):
        if cls._llm is None:
            cls._llm = ChatGoogleGenerativeAI(
                model="gemini-2.5-flash",
                google_api_key=GEMINI_API_KEY,
                temperature=0.2
            )
        return cls._llm