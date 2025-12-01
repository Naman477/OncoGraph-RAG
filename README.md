# OncoGraph-RAG: Graph-Enhanced RAG for Breast Cancer RCPs

![Knowledge Graph](assets/knowledge_graph.png)

## 📌 Overview
**OncoGraph-RAG** is a novel "Neuro-Symbolic" AI framework designed to assist Multidisciplinary Team Meetings (RCPs) in Breast Cancer treatment planning. Unlike standard RAG systems that rely solely on vector similarity, OncoGraph-RAG integrates a **Medical Knowledge Graph (KG)** to enforce strict clinical compliance with international guidelines (NCCN/ESMO).

This system addresses the critical gap of **"Compliance Validation"** in clinical AI, ensuring that generated treatment recommendations are not just semantically relevant but also logically correct.

## 🚀 Key Features
-   **Hybrid Retrieval Engine**: Combines **Vector Search** (ChromaDB) for unstructured text with **Graph Traversal** (NetworkX) for structured rules.
-   **Compliance Guardrails**: Automatically flags treatment plans that deviate from the "Gold Standard" guidelines.
-   **Real-time Dashboard**: Interactive UI for monitoring RCP discussions and visualizing compliance status.
-   **Analytics Suite**: Comprehensive charts for tracking compliance trends and identifying common clinical deviations.
-   **Knowledge Base Search**: Direct access to the structured guideline database.

## 🛠️ Tech Stack
-   **Backend**: Python, FastAPI, NetworkX, ChromaDB, Sentence-Transformers.
-   **Frontend**: React, Vite, TailwindCSS (via Vanilla CSS), Recharts, Lucide-React.
-   **Data**: Synthetic Transcripts (Darija/French code-switching) & NCCN/ESMO-inspired Knowledge Base.

## 📸 Visualizations & Screenshots

### 1. Real-time Compliance Dashboard
The dashboard analyzes the live transcript, extracts entities, and validates them against the graph.
![Dashboard Analysis](assets/dashboard_analysis.png)

### 2. Analytics & Statistics
Track the overall performance and compliance rates of the RCP decisions.
![Stats Dashboard](assets/stats_dashboard.png)

### 3. Advanced Analytics
Detailed breakdown of case distributions and compliance trends.

| Case Distribution | Compliance Heatmap |
| :---: | :---: |
| ![Bar](assets/case_distribution_bar.png) | ![Heatmap](assets/compliance_heatmap.png) |

| Compliance Trend | Overall Status |
| :---: | :---: |
| ![Line](assets/compliance_trend_line.png) | ![Pie](assets/compliance_pie.png) |

## 📦 Installation & Setup

### Prerequisites
-   Python 3.10+
-   Node.js 18+

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/OncoGraph-RAG.git
cd OncoGraph-RAG
```

### 2. Backend Setup
```bash
cd backend
pip install -r requirements.txt
# Start the API Server
uvicorn main:app --reload --port 8002
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
# Start the React App
npm run dev
```

## 🧪 Usage
1.  Open the application in your browser (default: `http://localhost:5173` or similar).
2.  **RCP Dashboard**: Select a patient case (e.g., "P001") to see the real-time analysis.
3.  **Knowledge Base**: Use the "Search" tab to query specific guidelines (e.g., "HER2").
4.  **Analytics**: View the "Analytics" tab for high-level statistics.

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
*Developed for the "Leveraging Multilingual RAG for Breast Cancer RCPs" Developer Challenge.*
