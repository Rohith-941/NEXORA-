from typing import Literal

from pydantic import BaseModel, Field


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=10000)
    agent: Literal["auto", "cybersecurity", "business", "startup"] = "auto"


class ChatResponse(BaseModel):
    agent: str
    response: str
