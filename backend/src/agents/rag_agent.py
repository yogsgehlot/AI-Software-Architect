from src.rag.rag_service import (RAGService)

class RAGAgent:
    def retrieve(self,requirement_analysis):
        query = str(requirement_analysis)
        context = (RAGService.retrieve_context(query))
        return context