from langchain_openai import ChatOpenAI
from src.config.settings import NVIDIA_API_KEY, LLM_PROVIDER, OLLAMA_BASE_URL, LLM_MODEL


class LLMService:
    _llm = None

    @classmethod
    def get_llm(cls):
        if cls._llm is None:
            if LLM_PROVIDER == "ollama":
                cls._llm = ChatOpenAI(
                    model=LLM_MODEL,
                    api_key="ollama",  # Ollama doesn't require a key, using a placeholder
                    base_url=OLLAMA_BASE_URL,
                    temperature=0.2,
                )
            else:
                cls._llm = ChatOpenAI(
                    model="meta/llama-3.3-70b-instruct",
                    api_key=NVIDIA_API_KEY,
                    base_url="https://integrate.api.nvidia.com/v1",
                    temperature=0.2,
                    max_tokens=4096
                )
        return cls._llm