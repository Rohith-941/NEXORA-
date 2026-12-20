import { useEffect, useState } from 'react'
import { Activity, ArrowDownRight, ArrowUpRight, Bot, Check, ChevronDown, Clock3, Command, Cpu, Plus, ShieldAlert, ShieldCheck, Sparkles, Zap } from 'lucide-react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { getHealth } from '../lib/api'

const trend = [
  {day:'Mon', tasks:24, threats:8},{day:'Tue',tasks:38,threats:12},{day:'Wed',tasks:31,threats:7},{day:'Thu',tasks:52,threats:16},{day:'Fri',tasks:44,threats:10},{day:'Sat',tasks:67,threats:19},{day:'Sun',tasks:59,threats:13},
]
const agents = [
  {name:'Threat Detection',type:'Cybersecurity',icon:ShieldCheck,color:'violet',status:'Active',runs:'1,284',desc:'Monitoring network activity'},
  {name:'Market Research',type:'Startup Intelligence',icon:Activity,color:'blue',status:'Active',runs:'856',desc:'Analyzing market signals'},
  {name:'Workflow Assistant',type:'Business Operations',icon:WorkflowIcon,color:'cyan',status:'Idle',runs:'642',desc:'Waiting for new tasks'},
  {name:'Log Analyzer',type:'Cybersecurity',icon:Cpu,color:'amber',status:'Active',runs:'519',desc:'Reviewing system events'},
]
function WorkflowIcon({size=18}) { return <Zap size={size}/> }
const events = [
  {icon:ShieldCheck,color:'green',title:'Threat scan completed',detail:'Threat Detection Agent · 14 findings reviewed',time:'2 min ago',tag:'Completed'},
  {icon:Activity,color:'blue',title:'Market analysis generated',detail:'Market Research Agent · SaaS industry',time:'18 min ago',tag:'Completed'},
  {icon:Bot,color:'violet',title:'Workflow execution started',detail:'Workflow Assistant · Lead qualification',time:'32 min ago',tag:'Running'},
  {icon:ShieldAlert,color:'amber',title:'Unusual login activity flagged',detail:'Security Monitor · Review recommended',time:'1 hr ago',tag:'Review'},
]

export default function Dashboard({ onNavigate }) {
  const [api,setApi] = useState('checking')
  useEffect(()=>{getHealth().then(x=>setApi(x.status==='ok'?'online':'offline'))},[])
  return <div className="page-content">
    <section className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-dot"/> YOUR COMMAND CENTER</div><h1>Good evening, Rohith <span className="wave">✦</span></h1><p>Here's what's happening across your intelligent workspace today.</p></div><button className="primary-button" onClick={()=>onNavigate('AI Chat')}><Plus size={17}/> New task</button></section>
    <section className="hero-banner"><div className="hero-glow glow-one"/><div className="hero-glow glow-two"/><div className="hero-copy"><div className="hero-pill"><Sparkles size={12}/> NEXORA INTELLIGENCE</div><h2>Your operations,<br/><span>on autopilot.</span></h2><p>8 specialized agents are ready to turn complex work into simple outcomes.</p><button onClick={()=>onNavigate('AI Agents')}>Explore your agents <span>↗</span></button></div><div className="orbit-art"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit-core"><Command size={34}/></div><div className="orbit-node node-a"><ShieldCheck size={17}/></div><div className="orbit-node node-b"><Bot size={17}/></div><div className="orbit-node node-c"><Activity size={17}/></div><div className="orbit-node node-d"><Zap size={16}/></div></div><div className="hero-foot"><span><i/> All systems operational</span><span>Last synced just now</span></div></section>
    <section className="stats-grid">
      <Stat icon={Bot} label="Total agent runs" value="12,486" change="18.6%" up note="vs. last week" color="violet"/>
      <Stat icon={Zap} label="Tasks automated" value="3,842" change="12.4%" up note="vs. last week" color="blue"/>
      <Stat icon={ShieldCheck} label="Threats analyzed" value="247" change="8.2%" up note="vs. last week" color="green"/>
      <Stat icon={Clock3} label="Time saved" value="126.5h" change="24.8%" up note="vs. last week" color="amber"/>
    </section>
    <section className="dashboard-grid"><div className="panel activity-panel"><div className="panel-heading"><div><h3>Workspace activity</h3><p>Agent executions over the last 7 days</p></div><button className="select-button">Last 7 days <ChevronDown size={14}/></button></div><div className="chart-legend"><span><i className="legend-violet"/> Agent runs</span><span><i className="legend-blue"/> Security events</span></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={trend} margin={{top:8,right:4,left:-22,bottom:0}}><defs><linearGradient id="runsFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8b7cff" stopOpacity={0.28}/><stop offset="95%" stopColor="#8b7cff" stopOpacity={0}/></linearGradient><linearGradient id="threatFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#42b8ed" stopOpacity={0.18}/><stop offset="95%" stopColor="#42b8ed" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#202a40" strokeDasharray="3 5" vertical={false}/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill:'#78839b',fontSize:11}} dy={10}/><Tooltip contentStyle={{background:'#11182b',border:'1px solid #2a3550',borderRadius:10,color:'#fff'}}/><Area type="monotone" dataKey="tasks" name="Agent runs" stroke="#9b8cff" strokeWidth={2.5} fill="url(#runsFill)"/><Area type="monotone" dataKey="threats" name="Security events" stroke="#42b8ed" strokeWidth={2} fill="url(#threatFill)"/></AreaChart></ResponsiveContainer></div></div>
      <div className="panel health-panel"><div className="panel-heading"><div><h3>System health</h3><p>Live platform status</p></div><span className="live-badge"><i/> LIVE</span></div><div className="health-score"><div className="score-ring"><div><strong>98<span>%</span></strong><small>HEALTHY</small></div></div><div className="health-caption"><b>Everything looks good</b><span>All core services are responding normally.</span></div></div><div className="service-list"><Service name="Agent orchestration" value="Operational"/><Service name="Database" value="Operational"/><Service name="API connection" value={api==='online'?'Connected':api==='checking'?'Checking':'Offline'} warning={api==='offline'}/><Service name="AI provider" value="Not configured" warning/></div></div></section>
    <section className="dashboard-grid lower-grid"><div className="panel agents-panel"><div className="panel-heading"><div><h3>Active agents</h3><p>Your specialized AI workforce</p></div><button className="text-link" onClick={()=>onNavigate('AI Agents')}>View all <span>→</span></button></div><div className="agent-list">{agents.map((agent)=>{const Icon=agent.icon;return <div className="agent-row" key={agent.name}><div className={`agent-icon ${agent.color}`}><Icon size={18}/></div><div className="agent-info"><b>{agent.name}</b><span>{agent.type}</span></div><div className="agent-runs"><b>{agent.runs}</b><span>runs</span></div><div className={`status ${agent.status==='Active'?'status-active':'status-idle'}`}><i/>{agent.status}</div></div>})}</div></div>
      <div className="panel events-panel"><div className="panel-heading"><div><h3>Recent activity</h3><p>Latest agent actions and events</p></div><button className="text-link" onClick={()=>onNavigate('Reports')}>Activity log <span>→</span></button></div><div className="event-list">{events.map((event)=>{const Icon=event.icon;return <div className="event-row" key={event.title}><div className={`event-icon ${event.color}`}><Icon size={16}/></div><div className="event-info"><b>{event.title}</b><span>{event.detail}</span><small>{event.time}</small></div><span className={`event-tag ${event.tag.toLowerCase()}`}>{event.tag}</span></div>})}</div></div></section>
    <div className="demo-note"><span><Sparkles size={13}/> Preview environment</span> Dashboard analytics and activity are sample data. Connect your agents and data sources to enable live insights.</div>
  </div>
}
function Stat({icon:Icon,label,value,change,up,note,color}) { return <div className="stat-card"><div className="stat-top"><div className={`stat-icon ${color}`}><Icon size={18}/></div><span className="stat-menu">•••</span></div><div className="stat-label">{label}</div><div className="stat-bottom"><strong>{value}</strong><span className="stat-change"><ArrowUpRight size={13}/>{change}</span></div><div className="stat-note">{note}</div></div> }
function Service({name,value,warning}) { return <div className="service-row"><span>{name}</span><b className={warning?'service-warning':'service-ok'}><i/>{value}</b></div> }
