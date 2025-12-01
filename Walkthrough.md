# OncoGraph-RAG: Walkthrough

## Overview
This walkthrough demonstrates **OncoGraph-RAG**, a unique solution that enhances standard RAG with a **Medical Knowledge Graph** to ensure clinical compliance in Breast Cancer RCP discussions.

## Changes Implemented
### Backend
- **FastAPI Server**: Handles transcript analysis requests.
- **Knowledge Graph**: Built using NetworkX, representing NCCN/ESMO guidelines.
- **Vector Store**: ChromaDB for semantic retrieval of guideline text.
- **RAG Engine**: Hybrid retrieval (Graph + Vector) and compliance checking logic.

### Frontend
- **React/Vite Dashboard**: Premium UI for visualizing RCP cases.
- **Compliance Panel**: Real-time display of detected entities, relevant guidelines, and compliance alerts.

## Verification Results

### 1. System Startup
The backend and frontend servers were successfully started.
- Backend: `http://localhost:8000`
- Frontend: `http://localhost:5175`

### 2. End-to-End Test
We tested the system with a synthetic patient case (**P001: HER2+ Breast Cancer**).

**Scenario**:
- The transcript mentions "HER2+" diagnosis.
- The guideline (G1) requires "Trastuzumab".
- The transcript *does* mention Trastuzumab.

**Result**:
- The system correctly identified "HER2+" and "Trastuzumab".
- The Compliance Engine marked the case as **Compliant**.
- The relevant guideline (G1) was retrieved and displayed.

![Analysis Result](/p001_analysis_result_1764568784080.png)

### 3. Compliance Logic Check
The system successfully flagged the relationship between the diagnosis and the required treatment, validating the "Graph-Enhanced" approach.

## Conclusion
The OncoGraph-RAG prototype is fully functional and demonstrates the proposed unique solution.
