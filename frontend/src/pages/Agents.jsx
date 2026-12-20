import { useEffect, useMemo, useState } from 'react'
import { Activity, Bot, BriefcaseBusiness, CirclePause, CirclePlay, Cpu, Plus, RefreshCw, Search, ShieldCheck, Trash2, X } from 'lucide-react'
import { createAgent, deleteAgent, getAgents, updateAgentStatus } from '../lib/api'

const categoryIcon = {
  Cybersecurity: ShieldCheck,
  'Business Operations': BriefcaseBusiness,
  'Startup Intelligence': Activity,
}

export default function Agents() {
  const [agents, setAgents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [showCreate, setShowCreate] = useState(false)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({ name: '', category: 'Cybersecurity', description: '' })

  async function loadAgents() {
    setLoading(true)
    setError('')
    try { setAgents(await getAgents()) }
    catch (err) { setError(`${err.message}. Check that the FastAPI backend is running.`) }
    finally { setLoading(false) }
  }

  useEffect(() => { loadAgents() }, [])

  const activeCount = agents.filter(a => a.status === 'active').length
  const filtered = useMemo(() => agents.filter(a =>
    (category === 'All' || a.category === category) &&
    `${a.name} ${a.description} ${a.category}`.toLowerCase().includes(search.toLowerCase())
  ), [agents, category, search])

  async function toggleAgent(agent) {
    try {
      const updated = await updateAgentStatus(agent.id, agent.status === 'active' ? 'idle' : 'active')
      setAgents(current => current.map(a => a.id === updated.id ? updated : a))
    } catch (err) { setError(err.message) }
  }

  async function addAgent(event) {
    event.preventDefault()
    setSaving(true)
    setError('')
    try {
      const created = await createAgent(form)
      setAgents(current => [...current, created])
      setForm({ name: '', category: 'Cybersecurity', description: '' })
      setShowCreate(false)
    } catch (err) { setError(err.message) }
    finally { setSaving(false) }
  }

  async function removeAgent(agent) {
    if (!window.confirm(`Delete ${agent.name}? This cannot be undone.`)) return
    try {
      await deleteAgent(agent.id)
      setAgents(current => current.filter(a => a.id !== agent.id))
    } catch (err) { setError(err.message) }
  }

  return <div className="page-content agents-page">
    <div className="welcome-row">
      <div><div className="eyebrow"><span className="eyebrow-dot"/> NEXORA CONTROL CENTER</div><h1>AI Agent Management</h1><p>Configure, activate and monitor your specialized AI workforce.</p></div>
      <button className="primary-button" onClick={() => setShowCreate(true)}><Plus size={16}/> Create agent</button>
    </div>

    <div className="agent-metrics">
      <div className="agent-metric"><span>Total agents</span><strong>{agents.length.toString().padStart(2, '0')}</strong><small>Registered in workspace</small></div>
      <div className="agent-metric"><span>Available</span><strong className="metric-green">{activeCount.toString().padStart(2, '0')}</strong><small>Marked active in registry</small></div>
      <div className="agent-metric"><span>Idle</span><strong>{(agents.length - activeCount).toString().padStart(2, '0')}</strong><small>Ready to be enabled</small></div>
      <div className="agent-metric"><span>Agent framework</span><strong className="framework-value"><Cpu size={18}/> Registry</strong><small>LangGraph execution is next</small></div>
    </div>

    {error && <div className="agent-error" role="alert">{error}<button onClick={() => setError('')} aria-label="Dismiss"><X size={15}/></button></div>}

    <div className="agent-toolbar">
      <div className="agent-search"><Search size={15}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search agents..."/></div>
      <div className="agent-filters">
        {['All', 'Cybersecurity', 'Business Operations', 'Startup Intelligence'].map(item => <button key={item} className={category === item ? 'selected' : ''} onClick={() => setCategory(item)}>{item === 'Startup Intelligence' ? 'Startup' : item === 'Business Operations' ? 'Business' : item}</button>)}
      </div>
      <button className="refresh-button" onClick={loadAgents} title="Refresh agents"><RefreshCw size={15}/></button>
    </div>

    {loading ? <div className="agents-empty"><RefreshCw className="spin" size={22}/><p>Loading agent registry...</p></div> : filtered.length === 0 ? <div className="agents-empty"><Bot size={26}/><h3>No agents found</h3><p>Try another search or create a new agent.</p></div> :
      <div className="agent-cards">{filtered.map(agent => {
        const Icon = categoryIcon[agent.category] || Bot
        const active = agent.status === 'active'
        return <article className="managed-agent-card" key={agent.id}>
          <div className="managed-agent-top"><div className={`managed-agent-icon ${agent.category === 'Cybersecurity' ? 'tone-green' : agent.category === 'Business Operations' ? 'tone-blue' : 'tone-violet'}`}><Icon size={19}/></div><span className={`managed-status ${active ? 'is-active' : 'is-idle'}`}><i/>{active ? 'Available' : 'Idle'}</span></div>
          <div className="managed-agent-category">{agent.category}</div><h3>{agent.name}</h3><p>{agent.description || 'No description provided.'}</p>
          <div className="managed-agent-footer"><span><Activity size={13}/> Registry status</span><div className="managed-agent-actions"><button className={active ? 'stop-agent' : 'start-agent'} onClick={() => toggleAgent(agent)}>{active ? <><CirclePause size={14}/> Disable</> : <><CirclePlay size={14}/> Enable</>}</button><button className="delete-agent" onClick={() => removeAgent(agent)} title="Delete agent"><Trash2 size={14}/></button></div></div>
        </article>
      })}</div>}

    <div className="agent-disclaimer"><Bot size={15}/><span>Agent status currently controls registry availability only. Live AI execution, tool permissions and LangGraph orchestration will be connected in the next milestone.</span></div>

    {showCreate && <div className="modal-backdrop" onClick={e => { if (e.target === e.currentTarget) setShowCreate(false) }}><form className="agent-modal" onSubmit={addAgent}>
      <div className="modal-heading"><div><div className="eyebrow">WORKSPACE CONFIGURATION</div><h2>Create a new agent</h2></div><button type="button" className="modal-close" onClick={() => setShowCreate(false)}><X size={18}/></button></div>
      <label>Agent name<input required minLength={2} maxLength={80} value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="e.g. Compliance Assistant"/></label>
      <label>Department<select value={form.category} onChange={e => setForm({...form, category: e.target.value})}><option>Cybersecurity</option><option>Business Operations</option><option>Startup Intelligence</option></select></label>
      <label>Description<textarea maxLength={240} rows={3} value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Describe what this agent is responsible for..."/></label>
      <div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setShowCreate(false)}>Cancel</button><button className="primary-button" disabled={saving}>{saving ? 'Creating...' : 'Create agent'}</button></div>
    </form></div>}
  </div>
}
