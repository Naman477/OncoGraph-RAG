# Comprehensive Report: OncoGraph-RAG

## 1. Literature Review & Research Gaps
The selected paper, *"Leveraging multilingual RAG for breast cancer RCPs"*, introduces a RAG framework for clinical discussions. However, it identifies key limitations:
- **Compliance Validation**: The system retrieves information but does not explicitly validate clinical decisions against strict guidelines (NCCN/ESMO).
- **Hallucination Risk**: Standard RAG can hallucinate if the retrieved context is ambiguous.
- **Structured Knowledge**: It relies purely on unstructured text retrieval, missing the structured relationships in medical protocols (e.g., "HER2+ implies Trastuzumab").

**Research Gap**: There is a need for a "Neuro-Symbolic" approach that combines the flexibility of LLMs with the rigidity of Clinical Guidelines to ensure patient safety and compliance.

## 2. Proposed Solution: OncoGraph-RAG
We propose **OncoGraph-RAG**, a Graph-Enhanced Retrieval-Augmented Generation system.

### Architecture
1.  **Hybrid Retrieval**:
    -   **Vector Store (ChromaDB)**: Retrieves unstructured text from guidelines.
    -   **Knowledge Graph (NetworkX)**: Retrieves structured relationships (Condition -> Treatment).
2.  **Compliance Engine**:
    -   Extracts clinical entities (Diagnosis, Biomarkers, Treatments) from the transcript.
    -   Traverses the Knowledge Graph to find the "Gold Standard" path.
    -   Compares the transcript's decision against the graph's path to flag non-compliance.

### Algorithm Steps
1.  **Input**: RCP Transcript (Darija/French).
2.  **Entity Extraction**: Identify `Condition` (e.g., HER2+) and `Proposed_Treatment` (e.g., Trastuzumab).
3.  **Graph Traversal**: Query KG for `Condition`. Get `Required_Treatment`.
4.  **Validation**:
    -   If `Proposed_Treatment` == `Required_Treatment`: **Compliant**.
    -   Else: **Warning/Non-Compliant**.
5.  **Output**: Compliance Report + Relevant Guidelines.

## 3. Research Questions & Objectives
-   **RQ1**: Can a Knowledge Graph reduce hallucinations in clinical RAG systems?
-   **RQ2**: How does OncoGraph-RAG compare to standard RAG in detecting non-compliant treatment plans?
-   **Objective**: To develop a prototype that demonstrates real-time compliance checking for Breast Cancer RCPs.

## 4. Comparative Analysis
| Feature | Standard RAG (Baseline) | OncoGraph-RAG (Proposed) |
| :--- | :--- | :--- |
| **Retrieval** | Semantic Similarity (Vector) | Hybrid (Vector + Graph) |
| **Compliance** | Implicit (depends on LLM) | Explicit (Rule/Graph-based) |
| **Explainability** | Low (Black box context) | High (Visual Graph Path) |
| **Hallucination** | Moderate Risk | Reduced (Constrained by Graph) |

## 5. Visualizations
*(See attached screenshots in the submission folder)*
-   **Dashboard View**: Shows the real-time transcript analysis.
-   **Compliance Panel**: Highlights the detected entities and the validation result.
