# NEXORA v1.0

An intermediate-level multi-agent AI operating system starter project.

## Stack
- Frontend: React + Vite + Tailwind CSS + Recharts + Lucide
- Backend: FastAPI + SQLAlchemy + SQLite
- AI orchestration: LangGraph integration point (provider/API key configured separately)

## Prerequisites
- Node.js 20+
- Python 3.10+

## Run the backend
```bash
cd backend
python -m venv .venv
# macOS/Linux
source .venv/bin/activate
# Windows: .venv\\Scripts\\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```
API docs: http://127.0.0.1:8000/docs

## Run the frontend
In another terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL (normally http://localhost:5173).

The dashboard uses demo analytics so the UI works immediately. Agent status and API health are fetched from FastAPI when available. No LLM key is required for this starter UI.

## Next implementation steps
1. Add authentication and user-scoped data.
2. Configure an LLM provider using environment variables; never commit API keys.
3. Implement LangGraph nodes/tools with human approval for sensitive actions.
4. Replace demo analytics with persisted task, finding and workflow records.

## Phase 2 — Agent Management

The AI Agents page is connected to the FastAPI agent registry and SQLite database.

### Agent management API

- `GET /api/agents` — list registered agents
- `POST /api/agents` — create an agent (starts idle)
- `PATCH /api/agents/{id}/status` — set registry status to `active` or `idle`
- `DELETE /api/agents/{id}` — remove an agent
- `GET /api/health` — backend health check

The Enable/Disable controls currently update registry availability only. They do not start background workers or execute LLM tasks. LangGraph task execution, provider configuration, audit history and permission controls are planned for the next milestone.

### Create a custom agent

Use the **Create agent** button on the AI Agents page. New agents are persisted in SQLite and remain available after restarting the backend.
