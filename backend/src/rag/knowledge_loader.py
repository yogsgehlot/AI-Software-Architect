from pathlib import Path

from src.rag.embedding_service import (
    EmbeddingService
)

from src.rag.vector_store import (
    VectorStore
)


class KnowledgeLoader:

    def __init__(self):

        self.vector_store = VectorStore()

    def load_documents(
        self,
        directory
    ):

        directory = Path(directory)

        if not directory.exists():

            raise FileNotFoundError(
                f"Knowledge folder not found: {directory}"
            )

        files = list(
            directory.rglob("*.md")
        )

        print("=" * 60)
        print(f"Found {len(files)} knowledge files")
        print("=" * 60)

        for file in files:

            print("Loading:", file.name)

            content = file.read_text(
                encoding="utf-8"
            )

            embedding = (
                EmbeddingService.embed_text(
                    content
                )
            )

            self.vector_store.add_document(
                embedding,
                content
            )

        print("=" * 60)
        print(
            "Total Documents:",
            len(self.vector_store.documents)
        )
        print("=" * 60)

        return self.vector_store