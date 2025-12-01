from knowledge_graph import MedicalKnowledgeGraph
from vector_store import MedicalVectorStore
import re
import os
import json
from dotenv import load_dotenv
from langchain_openai import ChatOpenAI
from langchain_core.prompts import PromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from pydantic import BaseModel, Field

# Load environment variables
load_dotenv()

class ComplianceResult(BaseModel):
    status: str = Field(description="Compliant, Non-Compliant, or Warning")
    issues: list[dict] = Field(description="List of issues with severity and message")
    detected_entities: list[str] = Field(description="List of medical entities found in transcript")

class OncoRAGEngine:
    def __init__(self, data_dir: str):
        self.kg = MedicalKnowledgeGraph(os.path.join(data_dir, "guidelines_kb.json"))
        self.vs = MedicalVectorStore(os.path.join(data_dir, "guidelines_kb.json"))
        
        # Initialize LLM
        api_key = os.getenv("OPENAI_API_KEY")
        if api_key and api_key != "your_api_key_here":
            self.llm = ChatOpenAI(model="gpt-4o-mini", temperature=0)
            self.parser = JsonOutputParser(pydantic_object=ComplianceResult)
            self.prompt = PromptTemplate(
                template="""You are an expert Medical Compliance Auditor for Oncology.
                
                Analyze the following doctor-patient transcript against the provided clinical guidelines.
                
                TRANSCRIPT:
                {transcript}
                
                RELEVANT GUIDELINES:
                {guidelines}
                
                INSTRUCTIONS:
                1. Identify if the doctor's treatment plan or recommendations align with the guidelines.
                2. Flag any missing standard-of-care steps (e.g., missing tests, wrong drugs).
                3. Extract key medical entities mentioned.
                4. Output strictly in JSON format.
                
                {format_instructions}
                """,
                input_variables=["transcript", "guidelines"],
                partial_variables={"format_instructions": self.parser.get_format_instructions()}
            )
            self.chain = self.prompt | self.llm | self.parser
        else:
            self.llm = None
            print("Warning: OPENAI_API_KEY not found. Using heuristic fallback.")

    def extract_entities(self, text: str):
        """Simple keyword matching against KG nodes."""
        found_entities = []
        all_concepts = [n for n, d in self.kg.graph.nodes(data=True) if d.get('type') == 'concept']
        text_lower = text.lower()
        for concept in all_concepts:
            if concept in text_lower:
                found_entities.append(concept)
        return list(set(found_entities))

    def analyze_transcript(self, transcript_text: str):
        # 1. Extract Entities (Heuristic first pass for retrieval)
        entities = self.extract_entities(transcript_text)
        
        # 2. Retrieve from KG & Vector Store
        kg_guidelines = self.kg.get_guidelines_for_concepts(entities)
        vs_results = self.vs.query(transcript_text)
        vs_guidelines = [m for m in vs_results['metadatas'][0]] if vs_results['metadatas'] else []

        # 3. Combine Context
        all_guidelines = {g['id']: g for g in kg_guidelines + vs_guidelines}.values()
        guidelines_list = list(all_guidelines)
        
        # 4. Check Compliance (LLM or Heuristic)
        if self.llm:
            try:
                # Format guidelines for prompt
                guidelines_str = json.dumps(guidelines_list, indent=2)
                result = self.chain.invoke({
                    "transcript": transcript_text,
                    "guidelines": guidelines_str
                })
                
                # Merge heuristic entities if LLM missed some (optional, but good for robustness)
                result['detected_entities'] = list(set(result.get('detected_entities', []) + entities))
                result['relevant_guidelines'] = guidelines_list
                return {
                    "entities_detected": result['detected_entities'],
                    "relevant_guidelines": guidelines_list,
                    "compliance_report": {
                        "status": result['status'],
                        "issues": result['issues']
                    }
                }
            except Exception as e:
                print(f"LLM Error: {e}. Falling back to heuristics.")
                return self._heuristic_analysis(transcript_text, guidelines_list, entities)
        else:
            return self._heuristic_analysis(transcript_text, guidelines_list, entities)

    def _heuristic_analysis(self, transcript_text, guidelines, entities):
        """Fallback rule-based analysis."""
        compliance_report = self.check_compliance_rules(transcript_text, guidelines)
        return {
            "entities_detected": entities,
            "relevant_guidelines": guidelines,
            "compliance_report": compliance_report
        }

    def search_guidelines(self, query: str):
        """Search guidelines using Vector Store."""
        results = self.vs.query(query, n_results=5)
        if results['metadatas']:
            return [m for m in results['metadatas'][0]]
        return []

    def check_compliance_rules(self, transcript: str, guidelines: list):
        """Original heuristic rules."""
        issues = []
        transcript_lower = transcript.lower()

        for g in guidelines:
            if "her2+" in g['nodes'] and "her2" in transcript_lower:
                if "trastuzumab" not in transcript_lower:
                    issues.append({
                        "severity": "High",
                        "message": f"Guideline {g['id']} recommends Trastuzumab for HER2+, but it was not detected."
                    })
            
            if "triple negative" in g['nodes'] and "triple negative" in transcript_lower:
                if "pembrolizumab" not in transcript_lower and "pd-l1" in transcript_lower:
                     issues.append({
                        "severity": "Medium",
                        "message": f"Guideline {g['id']} suggests Pembrolizumab for Triple Negative if PD-L1 positive."
                    })

        if not issues:
            return {"status": "Compliant", "issues": []}
        else:
            return {"status": "Non-Compliant / Warning", "issues": issues}
