from pathlib import Path

from src.rag.knowledge_loader import (
    KnowledgeLoader
)

from src.rag.retriever import (
    Retriever
)


class RAGService:

    _retriever = None

    @classmethod
    def get_retriever(cls):

        if cls._retriever is not None:
            return cls._retriever

        loader = KnowledgeLoader()

        knowledge_path = (
            Path(__file__)
            .resolve()
            .parent.parent
            / "knowledge"
        )

        print("=" * 60)
        print("Knowledge Path:", knowledge_path)
        print("=" * 60)

        vector_store = loader.load_documents(
            knowledge_path
        )

        cls._retriever = Retriever(
            vector_store
        )

        return cls._retriever

    @classmethod
    def retrieve_context(
        cls,
        query
    ):

        retriever = cls.get_retriever()

        docs = retriever.retrieve(query)

        return "\n\n".join(docs)