"""LangGraph orchestration entry point.

Next step: add an LLM provider, typed task state, routing node, specialist nodes,
and approval gates before tools can make external changes.
"""

def build_agent_graph():
    """Return a compiled LangGraph once provider configuration is added."""
    # Keep this explicit rather than silently making paid API calls at startup.
    raise NotImplementedError(
        "Configure an LLM provider and implement the LangGraph nodes before enabling execution."
    )
