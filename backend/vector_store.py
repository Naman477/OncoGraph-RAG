import chromadb
from chromadb.utils import embedding_functions
import json
import os

class MedicalVectorStore:
    def __init__(self, data_path: str):
        self.client = chromadb.Client()
        self.collection = self.client.create_collection(name="guidelines")
        self.embedding_fn = embedding_functions.DefaultEmbeddingFunction()
        self.load_data(data_path)

    def load_data(self, data_path: str):
        if not os.path.exists(data_path):
            return

        with open(data_path, 'r') as f:
            data = json.load(f)

        ids = []
        documents = []
        metadatas = []

        for item in data:
            ids.append(item['id'])
            # Combine topic, condition, and recommendation for the embedding text
            text = f"{item['topic']}: {item['condition']}. Recommendation: {item['recommendation']}"
            documents.append(text)
            # Convert list to string for metadata compatibility
            meta = item.copy()
            meta['nodes'] = ", ".join(item['nodes'])
            metadatas.append(meta)

        if ids:
            self.collection.add(
                ids=ids,
                documents=documents,
                metadatas=metadatas
            )

    def query(self, query_text: str, n_results: int = 2):
        results = self.collection.query(
            query_texts=[query_text],
            n_results=n_results
        )
        return results

# Usage
# vs = MedicalVectorStore("data/guidelines_kb.json")
# print(vs.query("HER2 positive treatment"))
