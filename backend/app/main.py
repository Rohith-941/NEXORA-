from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.core.database import Base, SessionLocal, engine
from app.api.routes import router
from app.api.auth_routes import router as auth_router
from app.models.user import User
from app.services.agent_service import seed_agents

Base.metadata.create_all(bind=engine)

with SessionLocal() as db:
    seed_agents(db)

app = FastAPI(
    title="NEXORA API",
    version="1.1.0",
    description="Multi-agent AI operating system API"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        settings.frontend_origin,
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)
app.include_router(auth_router)


@app.get("/")
def root():
    return {"message": "NEXORA API is running", "docs": "/docs"}
