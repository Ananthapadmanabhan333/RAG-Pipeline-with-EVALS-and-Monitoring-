# Axiom Platform 🌌

The Autonomous Enterprise RAG Operating System. 

## Vision
Axiom Platform is designed to be the central nervous system of enterprise AI knowledge. It acts as an autonomous AI retrieval operator that dynamically self-optimizes, ingests multimodal assets across all enterprise silos, maintains an ever-evolving semantic memory, and orchestrates retrieval via specialized AI agents.

## Project Structure
- `axiom-frontend/`: Next.js 15 UI with cinematic visualizations and observability dashboard.
- `axiom-backend/`: FastAPI orchestration core powered by LangGraph.
- `docker-compose.yml`: Local infrastructure deployment (Qdrant, Redis, PostgreSQL).

## Getting Started

1. **Start the Infrastructure**
```bash
docker-compose up -d
```

2. **Run the Backend**
```bash
cd axiom-backend
pip install -r requirements.txt
python main.py
```

3. **Run the Frontend**
```bash
cd axiom-frontend
npm run dev
```

## Features
- **Multi-Agent Orchestration**: Powered by LangGraph.
- **Enterprise Retrieval**: Hybrid vector and sparse search with cross-encoder reranking.
- **Zero-Trust Hallucination Detection**: Built-in evaluation and metric tracking.
- **Cinematic UI**: Next.js 15 app router, Tailwind CSS.

*Classification: STRICTLY CONFIDENTIAL // INTERNAL AI INFRASTRUCTURE*
