import sys
import os

# Add src to the path
sys.path.append(os.path.join(os.path.dirname(__file__), "src"))

from services.llm_service import LLMService
from config.settings import LLM_PROVIDER, LLM_MODEL, OLLAMA_BASE_URL

print(f"Testing LLM service with provider: {LLM_PROVIDER}")
print(f"Model: {LLM_MODEL}")
print(f"Base URL: {OLLAMA_BASE_URL}")

try:
    print("\nInitializing LLM...")
    llm = LLMService.get_llm()
    print("Sending prompt: 'use name 'Ram' make 20 words sentence")
    response = llm.invoke("use name 'Ram' make 20 words sentence")
    print("\nResponse:")
    print(response.content)
except Exception as e:
    print(f"\nError occurred: {e}")
    print("\nIf Ollama connection failed, please ensure:")
    print("1. Ollama is running on your system (check system tray or run 'ollama' in command line).")
    print(f"2. The model '{LLM_MODEL}' has been downloaded by running: ollama pull {LLM_MODEL}")
