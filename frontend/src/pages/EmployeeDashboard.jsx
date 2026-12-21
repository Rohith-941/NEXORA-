import {
  Bot,
  ClipboardList,
  Clock3,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react'

export default function EmployeeDashboard({ user, onNavigate }) {
  const name = user?.name?.split(' ')[0] || 'Employee'

  return (
    <div className="page-content">
      <section className="welcome-row">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-dot" /> EMPLOYEE WORKSPACE
          </div>
          <h1>Welcome, {name} <span className="wave">✦</span></h1>
          <p>Your workspace is ready. What would you like to accomplish today?</p>
        </div>
        <button className="primary-button" onClick={() => onNavigate('AI Chat')}>
          <Sparkles size={17} /> Open AI Assistant
        </button>
      </section>

      <section className="hero-banner">
        <div className="hero-glow glow-one" />
        <div className="hero-glow glow-two" />
        <div className="hero-copy">
          <div className="hero-pill"><Sparkles size={12} /> YOUR AI WORKSPACE</div>
          <h2>Work smarter.<br /><span>Achieve more.</span></h2>
          <p>Use NEXORA's specialized AI agents to simplify your daily work.</p>
          <button onClick={() => onNavigate('AI Chat')}>
            Start a conversation <span>↗</span>
          </button>
        </div>
        <div className="orbit-art">
          <div className="orbit orbit-a" />
          <div className="orbit orbit-b" />
          <div className="orbit-core"><Bot size={34} /></div>
          <div className="orbit-node node-a"><ShieldCheck size={17} /></div>
          <div className="orbit-node node-b"><Bot size={17} /></div>
          <div className="orbit-node node-c"><ClipboardList size={17} /></div>
          <div className="orbit-node node-d"><Sparkles size={16} /></div>
        </div>
        <div className="hero-foot">
          <span><i /> Workspace available</span>
          <span>Employee account</span>
        </div>
      </section>

      <section className="stats-grid">
        <Stat icon={ClipboardList} label="My tasks" value="0" color="violet" />
        <Stat icon={CheckCircle2} label="Completed tasks" value="0" color="green" />
        <Stat icon={Bot} label="AI conversations" value="0" color="blue" />
        <Stat icon={Clock3} label="Time saved" value="0h" color="amber" />
      </section>

      <section className="dashboard-grid">
        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>My workspace</h3>
              <p>Quick access to your work tools</p>
            </div>
          </div>
          <div className="employee-actions">
            <Action
              icon={Sparkles}
              title="AI Assistant"
              detail="Ask questions and complete tasks with AI."
              onClick={() => onNavigate('AI Chat')}
            />
            <Action
              icon={Bot}
              title="AI Agents"
              detail="Explore your specialized AI assistants."
              onClick={() => onNavigate('AI Agents')}
            />
            <Action
              icon={ShieldCheck}
              title="Cybersecurity"
              detail="Access defensive security intelligence."
              onClick={() => onNavigate('Cybersecurity')}
            />
          </div>
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>My tasks</h3>
              <p>Your assigned work will appear here</p>
            </div>
          </div>
          <div className="coming-panel">
            <div className="coming-icon"><ClipboardList size={24} /></div>
            <h2>No tasks assigned yet</h2>
            <p>Your administrator can assign tasks as the employee management module is connected.</p>
            <button className="secondary-button" onClick={() => onNavigate('AI Chat')}>
              Explore AI workspace <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      <div className="demo-note">
        <span><Sparkles size={13} /> Employee workspace</span>
        Task counts and activity will become live when task management is connected to the backend.
      </div>
    </div>
  )
}

function Stat({ icon: Icon, label, value, color }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <div className={`stat-icon ${color}`}><Icon size={18} /></div>
      </div>
      <div className="stat-label">{label}</div>
      <div className="stat-bottom"><strong>{value}</strong></div>
    </div>
  )
}

function Action({ icon: Icon, title, detail, onClick }) {
  return (
    <button className="agent-row employee-action" onClick={onClick}>
      <div className="agent-icon violet"><Icon size={18} /></div>
      <div className="agent-info">
        <b>{title}</b>
        <span>{detail}</span>
      </div>
      <ArrowRight size={17} />
    </button>
  )
}
