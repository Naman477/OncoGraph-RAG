from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
import json
from .rag_engine import OncoRAGEngine

app = FastAPI(title="OncoGraph-RAG API")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Engine
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "data")
engine = OncoRAGEngine(DATA_DIR)

class TranscriptRequest(BaseModel):
    transcript_text: str

@app.get("/")
def read_root():
    return {"message": "OncoGraph-RAG Backend is running"}

@app.get("/transcripts")
def get_transcripts():
    """Return list of synthetic transcripts for the demo."""
    path = os.path.join(DATA_DIR, "synthetic_transcripts.json")
    if os.path.exists(path):
        with open(path, 'r') as f:
            return json.load(f)
    return []

@app.get("/search")
def search_guidelines(q: str):
    """Search for guidelines by keyword."""
    return engine.search_guidelines(q)

@app.get("/stats")
def get_stats():
    """Return dashboard statistics."""
    # In a real app, this would query a database of past analyses.
    # Here we mock it based on our synthetic data.
    return {
        "total_cases": 124,
        "compliant_cases": 98,
        "non_compliant_cases": 26,
        "compliance_rate": 79,
        "top_issues": [
            {"topic": "HER2+ Treatment", "count": 12},
            {"topic": "Fertility Preservation", "count": 8},
            {"topic": "Genetic Testing", "count": 6}
        ]
    }

@app.post("/analyze")
def analyze_transcript(request: TranscriptRequest):
    """Analyze a transcript for compliance."""
    try:
        result = engine.analyze_transcript(request.transcript_text)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
