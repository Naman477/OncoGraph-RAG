# OncoGraph-RAG: Graph-Enhanced RAG for Breast Cancer RCPs

![Knowledge Graph](assets/knowledge_graph.png)

## 📌 Overview
**OncoGraph-RAG** is a novel "Neuro-Symbolic" AI framework designed to assist Multidisciplinary Team Meetings (RCPs) in Breast Cancer treatment planning. Unlike standard RAG systems that rely solely on vector similarity, OncoGraph-RAG integrates a **Medical Knowledge Graph (KG)** to enforce strict clinical compliance with international guidelines (NCCN/ESMO).

This system addresses the critical gap of **"Compliance Validation"** in clinical AI, ensuring that generated treatment recommendations are not just semantically relevant but also logically correct.

## 🚀 Key Features
-   **Hybrid Intelligence Engine**: 
    -   **AI Mode**: Uses **LangChain** and **GPT-4o** to intelligently analyze transcripts against guidelines.
    -   **Heuristic Fallback**: Safely reverts to rule-based logic if no API key is present.
-   **Medical Knowledge Graph**: Enforces "Gold Standard" clinical pathways using Graph Traversal.
-   **Modern UI/UX**: A stunning, dark-themed interface built with **Tailwind CSS v4** and **Framer Motion**, featuring glassmorphism and smooth animations.
-   **Real-time Dashboard**: Interactive chat-style interface for monitoring doctor-patient interactions.
-   **Analytics Suite**: Comprehensive charts for tracking compliance trends and identifying common clinical deviations.

## 🛠️ Tech Stack
-   **Backend**: Python, FastAPI, **LangChain**, **OpenAI**, NetworkX, ChromaDB.
-   **Frontend**: React, Vite, **Tailwind CSS v4**, **Framer Motion**, Recharts, Lucide-React.
-   **Data**: Synthetic Transcripts (Darija/French code-switching) & NCCN/ESMO-inspired Knowledge Base.

## 📸 Visualizations
The application features a completely redesigned UI:

### 1. Real-time Compliance Dashboard
The dashboard analyzes the live transcript, extracts entities, and validates them against the graph.
![Dashboard Analysis](assets/dashboard_new.png)

### 2. Analytics & Statistics
Track the overall performance and compliance rates of the RCP decisions.
![Stats Dashboard](assets/analytics_new.png)

### 3. Knowledge Base Search
Search for clinical guidelines and protocols.
![Search Interface](assets/search_new.png)

## 📦 Installation & Setup
```bash
git clone https://github.com/yourusername/OncoGraph-RAG.git
cd OncoGraph-RAG
```

### 2. Backend Setup
```bash
cd backend
# Install dependencies (including LangChain)
pip install -r requirements.txt

# (Optional) Enable AI Mode
# Rename .env.example to .env and add your OpenAI API Key
# cp .env.example .env

# Start the API Server
python main.py
```
*Server runs on `http://localhost:8002`*

### 3. Frontend Setup
```bash
cd ../frontend
# Install dependencies
npm install

# Start the React App
npm run dev
```
*App runs on `http://localhost:5173`*

## 🧪 Usage
1.  Open the application in your browser (`http://localhost:5173`).
2.  **RCP Dashboard**: Select a patient case (e.g., "P001") to see the real-time analysis.
3.  **AI Analysis**: If configured, the AI will automatically generate a detailed compliance report. Otherwise, the heuristic engine will provide a standard report.
4.  **Knowledge Base**: Use the "Search" tab to query specific guidelines (e.g., "HER2").
5.  **Analytics**: View the "Analytics" tab for high-level statistics.

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
*Developed for the "Leveraging Multilingual RAG for Breast Cancer RCPs" Developer Challenge.*
