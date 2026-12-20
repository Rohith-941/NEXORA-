from sqlalchemy.orm import Session
from app.models.agent import Agent

SEED_AGENTS = [
    ("Threat Detection", "Cybersecurity", "Reviews defensive security signals and flags anomalies.", "active"),
    ("Log Analyzer", "Cybersecurity", "Summarizes application and infrastructure logs.", "active"),
    ("Vulnerability Assessment", "Cybersecurity", "Organizes authorized scan results by risk.", "idle"),
    ("Security Reporter", "Cybersecurity", "Creates remediation-focused security reports.", "idle"),
    ("Market Research", "Startup Intelligence", "Structures market research and competitor information.", "active"),
    ("Business Planner", "Startup Intelligence", "Turns validated ideas into business plan drafts.", "idle"),
    ("Workflow Assistant", "Business Operations", "Coordinates routine operational tasks.", "idle"),
    ("Data Analyst", "Business Operations", "Analyzes uploaded business datasets.", "active"),
]


def seed_agents(db: Session) -> None:
    if db.query(Agent).count() == 0:
        db.add_all([Agent(name=n, category=c, description=d, status=s) for n, c, d, s in SEED_AGENTS])
        db.commit()


def list_agents(db: Session):
    return db.query(Agent).order_by(Agent.id).all()


def create_agent(db: Session, payload):
    agent = Agent(name=payload.name.strip(), category=payload.category.strip(),
                  description=payload.description.strip(), status="idle")
    db.add(agent)
    db.commit()
    db.refresh(agent)
    return agent


def update_agent_status(db: Session, agent_id: int, status: str):
    agent = db.query(Agent).filter(Agent.id == agent_id).first()
    if agent is None:
        return None
    agent.status = status
    db.commit()
    db.refresh(agent)
    return agent


def delete_agent(db: Session, agent_id: int):
    agent = db.query(Agent).filter(Agent.id == agent_id).first()
    if agent is None:
        return False
    db.delete(agent)
    db.commit()
    return True
