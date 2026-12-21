import { useState, useRef, useEffect } from 'react'
import {
  Sparkles, Plus, MessageSquare, Compass, Code2,
  ShieldCheck, Network, User, ArrowUp, PanelLeftClose
} from 'lucide-react'
import { sendChatMessage } from '../lib/api'

const agents = [
  {
    id: 'auto',
    name: 'AI Assistant',
    description: 'Automatically selects the best specialist.',
    icon: MessageSquare,
    greeting: 'What can I help you accomplish today?',
    suggestions: [
      ['Analyze security risks', 'Find threats and strengthen your systems.', 'Analyze my cybersecurity risks and recommend defensive improvements.'],
      ['Build a startup strategy', 'Turn an idea into an actionable plan.', 'Help me develop a complete startup strategy for an AI business.'],
      ['Improve my business', 'Discover ways to grow revenue.', 'Create a practical plan to improve business sales and revenue.'],
      ['Help me build', 'Plan and solve technical challenges.', 'Help me plan and build a modern AI-powered application.'],
    ],
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity Agent',
    description: 'Threat detection, security analysis and protection.',
    icon: ShieldCheck,
    greeting: 'How can I help secure your systems?',
    suggestions: [
      ['Security assessment', 'Evaluate risks in your systems.', 'Create a cybersecurity risk assessment checklist for my organization.'],
      ['Threat analysis', 'Understand potential cyber threats.', 'Explain how to identify and respond to phishing and malware threats.'],
      ['Network protection', 'Strengthen your network defenses.', 'Recommend defensive network security improvements for a small business.'],
      ['Incident response', 'Prepare for security incidents.', 'Create an incident response plan for a cybersecurity incident.'],
    ],
  },
  {
    id: 'business',
    name: 'Business Agent',
    description: 'Operations, marketing, sales and business growth.',
    icon: Network,
    greeting: 'What business challenge can we solve?',
    suggestions: [
      ['Grow revenue', 'Find practical ways to increase sales.', 'Create a practical strategy to increase business revenue.'],
      ['Improve operations', 'Make daily workflows more efficient.', 'Help me optimize business operations and workflows.'],
      ['Marketing strategy', 'Reach and convert more customers.', 'Create a marketing strategy for my business.'],
      ['Customer growth', 'Improve customer acquisition and retention.', 'Develop a customer acquisition and retention plan.'],
    ],
  },
  {
    id: 'startup',
    name: 'Startup Agent',
    description: 'Idea validation, MVPs, strategy and startup growth.',
    icon: Compass,
    greeting: "Let's turn your startup idea into reality.",
    suggestions: [
      ['Validate my idea', 'Test demand before building.', 'Help me validate my startup idea and identify target customers.'],
      ['Plan my MVP', 'Define the first version of your product.', 'Create an MVP roadmap with essential features and milestones.'],
      ['Business model', 'Build a sustainable business model.', 'Help me design a business model for my startup.'],
      ['Launch strategy', 'Plan your product launch.', 'Create a 30-day startup launch strategy.'],
    ],
  },
]

export default function AIChat() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeAgent, setActiveAgent] = useState('auto')
  const textareaRef = useRef(null)
  const bottomRef = useRef(null)

  const selectedAgent = agents.find(agent => agent.id === activeAgent) || agents[0]

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  function newChat() {
    setMessages([])
    setInput('')
    setError('')
  }

  function selectAgent(agentId) {
    if (agentId === activeAgent) return
    setActiveAgent(agentId)
    setMessages([])
    setInput('')
    setError('')
  }

  async function handleSend(event) {
    event?.preventDefault()
    const message = input.trim()

    if (!message || loading) return

    setMessages(previous => [...previous, {
      role: 'user',
      content: message,
      agent: activeAgent,
    }])
    setInput('')
    setError('')
    setLoading(true)

    try {
      const result = await sendChatMessage(message, activeAgent)

      setMessages(previous => [...previous, {
        role: 'assistant',
        content: result.response,
        agent: result.agent,
      }])
    } catch (err) {
      setError(err.message || 'Unable to reach NEXORA AI. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      handleSend()
    }
  }

  return (
    <div className={`gemini-workspace ${sidebarOpen ? '' : 'sidebar-collapsed'}`}>
      <aside className="gemini-sidebar">
        <div className="gemini-sidebar-top">
          <button
            className="gemini-icon-button"
            onClick={() => setSidebarOpen(false)}
            title="Close sidebar"
          >
            <PanelLeftClose size={20} />
          </button>
          <span className="gemini-sidebar-brand">NEXORA</span>
        </div>

        <button className="gemini-new-chat" onClick={newChat}>
          <Plus size={18} />
          <span>New chat</span>
        </button>

        <div className="gemini-sidebar-section">
          <span className="gemini-section-label">YOUR WORKSPACE</span>

          {agents.map(agent => {
            const Icon = agent.icon
            return (
              <button
                key={agent.id}
                type="button"
                className={`gemini-nav-item ${activeAgent === agent.id ? 'active' : ''}`}
                onClick={() => selectAgent(agent.id)}
                aria-pressed={activeAgent === agent.id}
                title={agent.description}
              >
                <Icon size={17} />
                <span>{agent.name}</span>
              </button>
            )
          })}
        </div>

        <div className="gemini-sidebar-bottom">
          <div className="gemini-status-dot" />
          <span>AI systems operational</span>
        </div>
      </aside>

      <main className="gemini-main">
        <header className="gemini-topbar">
          <div className="gemini-topbar-left">
            {!sidebarOpen && (
              <button
                className="gemini-icon-button"
                onClick={() => setSidebarOpen(true)}
                title="Open sidebar"
              >
                <PanelLeftClose size={20} />
              </button>
            )}
            <span className="gemini-page-name">NEXORA <span>AI</span></span>
          </div>
          <div className="gemini-model-label">
            <span className="gemini-status-dot" />
            {selectedAgent.name}
          </div>
        </header>

        <section className={`gemini-conversation ${messages.length ? 'has-messages' : ''}`}>
          {messages.length === 0 ? (
            <div className="gemini-welcome">
              <div className="gemini-welcome-icon">
                <Sparkles size={30} />
              </div>

              <div className="gemini-greeting">
                <span>Hello, welcome to</span>
                <h1><span>NEXORA</span> Intelligence.</h1>
                <p>{selectedAgent.greeting}</p>
                <small>{selectedAgent.description}</small>
              </div>

              <div className="gemini-suggestions">
                {selectedAgent.suggestions.map(([title, description, prompt], index) => {
                  const Icon = [ShieldCheck, Network, Compass, Code2][index]
                  return (
                    <button
                      className="gemini-suggestion"
                      key={title}
                      onClick={() => {
                        setInput(prompt)
                        textareaRef.current?.focus()
                      }}
                    >
                      <span className="gemini-suggestion-icon">
                        <Icon size={19} />
                      </span>
                      <span className="gemini-suggestion-text">
                        <strong>{title}</strong>
                        <small>{description}</small>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          ) : (
            <div className="gemini-messages">
              {messages.map((message, index) => (
                <article className={`gemini-message ${message.role}`} key={index}>
                  {message.role === 'user' ? (
                    <div className="gemini-user-avatar"><User size={17} /></div>
                  ) : (
                    <div className="gemini-ai-avatar"><Sparkles size={18} /></div>
                  )}

                  <div className="gemini-message-content">
                    {message.role === 'assistant' && (
                      <div className="gemini-agent-name">
                        NEXORA <span>· {agents.find(a => a.id === message.agent)?.name || message.agent || 'AI Specialist'}</span>
                      </div>
                    )}
                    <div className="gemini-message-text">{message.content}</div>
                  </div>
                </article>
              ))}

              {loading && (
                <div className="gemini-thinking">
                  <div className="gemini-ai-avatar"><Sparkles size={18} /></div>
                  <div>
                    <strong>{selectedAgent.name} is thinking</strong>
                    <div className="gemini-thinking-dots"><i /><i /><i /></div>
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>
          )}
        </section>

        <div className="gemini-composer-area">
          {error && <div className="gemini-error">{error}</div>}

          <form className="gemini-composer" onSubmit={handleSend}>
            <textarea
              ref={textareaRef}
              value={input}
              onChange={event => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={`Message ${selectedAgent.name}...`}
              rows={2}
              maxLength={10000}
              disabled={loading}
            />
            <div className="gemini-composer-footer">
              <span className="gemini-composer-hint">
                <Sparkles size={14} /> Powered by NEXORA Intelligence
              </span>
              <button
                className="gemini-send-button"
                type="submit"
                disabled={loading || !input.trim()}
                title="Send message"
              >
                {loading ? <Sparkles size={18} /> : <ArrowUp size={20} />}
              </button>
            </div>
          </form>

          <p className="gemini-disclaimer">
            NEXORA can make mistakes. Verify important information.
          </p>
        </div>
      </main>
    </div>
  )
}
