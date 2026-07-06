from src.rag.embedding_service import (EmbeddingService)

class Retriever:
    def __init__(self,vector_store):
        self.vector_store = (vector_store)

    def retrieve(self,query,top_k=3):
        embedding = (EmbeddingService.embed_text(query))
        return self.vector_store.search(embedding,top_k)