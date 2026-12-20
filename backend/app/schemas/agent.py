from pydantic import BaseModel, ConfigDict, Field


class AgentCreate(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    category: str = Field(min_length=2, max_length=40)
    description: str = Field(default="", max_length=240)


class AgentStatusUpdate(BaseModel):
    status: str = Field(pattern="^(active|idle)$")


class AgentOut(BaseModel):
    id: int
    name: str
    category: str
    description: str
    status: str
    model_config = ConfigDict(from_attributes=True)
