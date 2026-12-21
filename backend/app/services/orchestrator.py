from typing import TypedDict

from langgraph.graph import StateGraph, START, END
from langchain_groq import ChatGroq

from app.core.config import settings


class AgentState(TypedDict):
    message: str
    selected_agent: str
    agent_type: str
    response: str


def get_llm():
    if not settings.groq_api_key:
        raise ValueError("Groq API key is not configured.")

    return ChatGroq(
        model=settings.llm_model,
        api_key=settings.groq_api_key,
        temperature=0.2,
    )


def router_node(state: AgentState):
    selected = state["selected_agent"]

    if selected != "auto":
        return {"agent_type": selected}

    message = state["message"].lower()

    cyber_keywords = [
        "security", "cyber", "hack", "malware",
        "vulnerability", "firewall", "threat", "phishing",
    ]

    business_keywords = [
        "business", "operations", "revenue",
        "marketing", "sales", "customer", "profit",
    ]

    if any(word in message for word in cyber_keywords):
        agent = "cybersecurity"
    elif any(word in message for word in business_keywords):
        agent = "business"
    else:
        agent = "startup"

    return {"agent_type": agent}


def specialist_node(state: AgentState):
    agent = state["agent_type"]

    instructions = {
        "cybersecurity": (
            "You are NEXORA's Cybersecurity Specialist. "
            "Focus on defensive security, threat detection, "
            "risk assessment, incident response and remediation. "
            "Never assist with unauthorized attacks."
        ),
        "business": (
            "You are NEXORA's Business Operations Specialist. "
            "Help with business operations, productivity, "
            "marketing, sales, customers, finance and growth."
        ),
        "startup": (
            "You are NEXORA's Startup Strategy Specialist. "
            "Help founders with idea validation, product strategy, "
            "MVPs, business models, fundraising and execution."
        ),
    }

    result = get_llm().invoke([
        ("system", instructions[agent]),
        ("human", state["message"]),
    ])

    return {"response": result.content}


def build_agent_graph():
    graph = StateGraph(AgentState)

    graph.add_node("router", router_node)
    graph.add_node("specialist", specialist_node)

    graph.add_edge(START, "router")
    graph.add_edge("router", "specialist")
    graph.add_edge("specialist", END)

    return graph.compile()


agent_graph = build_agent_graph()


def run_agent(message: str, selected_agent: str = "auto"):
    result = agent_graph.invoke({
        "message": message,
        "selected_agent": selected_agent,
        "agent_type": "",
        "response": "",
    })

    return {
        "agent": result["agent_type"],
        "response": result["response"],
    }
