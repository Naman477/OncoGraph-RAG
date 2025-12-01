# Case Study: Enhancing Breast Cancer RCPs with AI

## 1. Problem Statement
Multidisciplinary Team Meetings (RCPs) are critical for breast cancer treatment planning. However, ensuring every decision aligns with rapidly changing international guidelines (NCCN, ESMO) is challenging due to human fatigue and information overload. The goal is to build an AI assistant that monitors the discussion and flags potential non-compliance in real-time.

## 2. Data Preprocessing
-   **Transcripts**: Synthetic dialogues were generated simulating the code-switching nature of North African clinical settings (French/Darija).
-   **Guidelines**: NCCN and ESMO guidelines for Breast Cancer were structured into a JSON-based Knowledge Graph (Nodes: Conditions, Treatments; Edges: Recommendations).
-   **Vectorization**: Guideline texts were chunked and embedded using `sentence-transformers` for the Vector Store.

## 3. Model Selection & Development
We selected a **Hybrid RAG** approach.
-   **Why Graph?** Medical guidelines are inherently structured (If A then B). A graph captures this better than vector embeddings alone.
-   **Why Vector?** Nuanced clinical notes and unstructured discussions need semantic search.
-   **Implementation**: Python (FastAPI) for the backend, NetworkX for the graph, ChromaDB for vectors, and React for the frontend.

## 4. Visualizations & Insights
The system was tested with a "HER2+ Patient" scenario.
-   **Insight**: The system correctly identified that "Trastuzumab" was required.
-   **Visualization**: The dashboard displayed a "Green/Compliant" status when the doctor mentioned the drug, and a "Red/Warning" when it was omitted (in testing).
-   *(See `p001_analysis_result.png` for the dashboard output)*

## 5. Recommendations
1.  **Expand the Graph**: Incorporate the full NCCN guideline set (PDF parsing to Graph).
2.  **ASR Integration**: Connect the system to a live microphone with a finetuned Whisper model for real-time transcription.
3.  **Clinical Pilot**: Test with historical RCP data to measure False Positive/Negative rates in compliance flagging.
