import faiss
import numpy as np

class VectorStore:
    def __init__(self,dimension=384):
        self.dimension = dimension
        self.index = (faiss.IndexFlatL2(dimension))
        self.documents = []

    def add_document(self,embedding,document):
        vector = np.array([embedding]).astype("float32")
        self.index.add(vector)
        self.documents.append(document)

    def search(
        self,
        embedding,
        k=3
    ):

        if len(self.documents) == 0:

            print("Knowledge base is empty.")

            return []

        vector = np.array(
            [embedding],
            dtype=np.float32
        )

        k = min(
            k,
            len(self.documents)
        )

        distances, indices = self.index.search(
            vector,
            k
        )

        print("Documents:", len(self.documents))
        print("Index Total:", self.index.ntotal)
        print("Indices:", indices)

        results = []

        for idx in indices[0]:

            if idx == -1:
                continue

            if idx >= len(self.documents):
                continue

            results.append(
                self.documents[idx]
            )

        return results