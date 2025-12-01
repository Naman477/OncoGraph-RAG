from .knowledge_graph import MedicalKnowledgeGraph
from .vector_store import MedicalVectorStore
import re

class OncoRAGEngine:
    def __init__(self, data_dir: str):
        self.kg = MedicalKnowledgeGraph(os.path.join(data_dir, "guidelines_kb.json"))
        self.vs = MedicalVectorStore(os.path.join(data_dir, "guidelines_kb.json"))

    def extract_entities(self, text: str):
        """Simple keyword matching against KG nodes."""
        found_entities = []
        # Get all concept nodes from KG
        all_concepts = [n for n, d in self.kg.graph.nodes(data=True) if d.get('type') == 'concept']
        
        text_lower = text.lower()
        for concept in all_concepts:
            # Simple substring match
            if concept in text_lower:
                found_entities.append(concept)
        return list(set(found_entities))

    def analyze_transcript(self, transcript_text: str):
        # 1. Extract Entities
        entities = self.extract_entities(transcript_text)
        
        # 2. Retrieve from KG (Graph Traversal)
        kg_guidelines = self.kg.get_guidelines_for_concepts(entities)
        
        # 3. Retrieve from Vector Store (Semantic Search)
        vs_results = self.vs.query(transcript_text)
        vs_guidelines = [m for m in vs_results['metadatas'][0]] if vs_results['metadatas'] else []

        # 4. Combine Context
        # Deduplicate based on ID
        all_guidelines = {g['id']: g for g in kg_guidelines + vs_guidelines}.values()
        
        # 5. Check Compliance (Rule-based Logic for Demo)
        compliance_report = self.check_compliance(transcript_text, list(all_guidelines))
        
        return {
            "entities_detected": entities,
            "relevant_guidelines": list(all_guidelines),
            "compliance_report": compliance_report
        }

    def search_guidelines(self, query: str):
        """Search guidelines using Vector Store."""
        results = self.vs.query(query, n_results=5)
        if results['metadatas']:
            return [m for m in results['metadatas'][0]]
        return []

    def check_compliance(self, transcript: str, guidelines: list):
        """
        Simulates an LLM checking compliance.
        In a real system, this would prompt GPT-4/Gemini with the transcript + guidelines.
        Here we use simple heuristic rules based on the synthetic data.
        """
        issues = []
        transcript_lower = transcript.lower()

        for g in guidelines:
            # Rule 1: If HER2+ is mentioned, Trastuzumab must be mentioned
            if "her2+" in g['nodes'] and "her2" in transcript_lower:
                if "trastuzumab" not in transcript_lower:
                    issues.append({
                        "severity": "High",
                        "message": f"Guideline {g['id']} recommends Trastuzumab for HER2+, but it was not detected in the transcript."
                    })
            
            # Rule 2: If Triple Negative, check for Immunotherapy discussion if PD-L1 is mentioned
            if "triple negative" in g['nodes'] and "triple negative" in transcript_lower:
                if "pembrolizumab" not in transcript_lower and "pd-l1" in transcript_lower:
                     issues.append({
                        "severity": "Medium",
                        "message": f"Guideline {g['id']} suggests considering Pembrolizumab for Triple Negative if PD-L1 positive."
                    })

        if not issues:
            return {"status": "Compliant", "issues": []}
        else:
            return {"status": "Non-Compliant / Warning", "issues": issues}

import os
