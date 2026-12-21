from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.schemas.agent import AgentCreate, AgentOut, AgentStatusUpdate
from app.schemas.chat import ChatRequest, ChatResponse
from app.services.agent_service import (
    create_agent, delete_agent, list_agents, update_agent_status,
)
from app.api.auth_routes import get_current_user
from app.models.user import User
from app.services.orchestrator import run_agent

router = APIRouter(prefix="/api")


@router.get("/health")
def health():
    return {"status": "ok", "service": "NEXORA API", "version": "1.1.0"}


@router.get("/agents", response_model=list[AgentOut])
def agents(db: Session = Depends(get_db)):
    return list_agents(db)


@router.post("/agents", response_model=AgentOut, status_code=status.HTTP_201_CREATED)
def add_agent(payload: AgentCreate, db: Session = Depends(get_db)):
    existing = next(
        (a for a in list_agents(db)
         if a.name.lower() == payload.name.strip().lower()),
        None,
    )
    if existing:
        raise HTTPException(status_code=409, detail="An agent with this name already exists.")
    return create_agent(db, payload)


@router.patch("/agents/{agent_id}/status", response_model=AgentOut)
def set_agent_status(agent_id: int, payload: AgentStatusUpdate, db: Session = Depends(get_db)):
    agent = update_agent_status(db, agent_id, payload.status)
    if agent is None:
        raise HTTPException(status_code=404, detail="Agent not found.")
    return agent


@router.delete("/agents/{agent_id}", status_code=status.HTTP_204_NO_CONTENT)
def remove_agent(agent_id: int, db: Session = Depends(get_db)):
    if not delete_agent(db, agent_id):
        raise HTTPException(status_code=404, detail="Agent not found.")
    return None


@router.post("/chat", response_model=ChatResponse)
def chat(
    payload: ChatRequest,
    user: User = Depends(get_current_user),
):
    try:
        result = run_agent(payload.message, payload.agent)
        return ChatResponse(**result)
    except Exception:
        raise HTTPException(
            status_code=503,
            detail="AI service is temporarily unavailable. Check API billing and configuration.",
        )
