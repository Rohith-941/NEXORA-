import { useEffect, useState } from 'react'

import {
  Bot, BriefcaseBusiness, FileBarChart, LockKeyhole,
  Network, ShieldCheck, Sparkles, Workflow,
} from 'lucide-react'

import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import Dashboard from './pages/Dashboard'
import Agents from './pages/Agents'
import AIChat from './pages/AIChat'
import EmployeeDashboard from './pages/EmployeeDashboard'
import Employees from './pages/Employees'
import Auth from './pages/Auth'

import {
  getCurrentUser,
  logoutUser,
} from './lib/api'

const pageMeta = {
  'AI Agents': {
    icon: Bot,
    title: 'AI Agents',
    description: 'Manage your specialized AI workforce.',
    cards: ['8 agents configured', '3 agents active', '12,486 total runs'],
  },
  Cybersecurity: {
    icon: ShieldCheck,
    title: 'Cybersecurity',
    description: 'Monitor security signals and review defensive analysis.',
    cards: ['247 events analyzed', '12 items need review', '98% scan completion'],
  },
  'Business Ops': {
    icon: BriefcaseBusiness,
    title: 'Business Operations',
    description: 'Coordinate repeatable work across your business.',
    cards: ['16 workflows', '42 tasks automated', '8 pending tasks'],
  },
  'Startup Lab': {
    icon: Network,
    title: 'Startup Intelligence',
    description: 'Research markets, validate ideas and shape business plans.',
    cards: ['24 research briefs', '8 market segments', '5 saved concepts'],
  },
  Workflows: {
    icon: Workflow,
    title: 'Workflows',
    description: 'Design and monitor multi-agent processes.',
    cards: ['16 workflows', '4 running now', '92% success rate'],
  },
  'AI Chat': {
    icon: Sparkles,
    title: 'AI Command',
    description: 'Give NEXORA a task and route it to the right specialist.',
    cards: [],
  },
  Reports: {
    icon: FileBarChart,
    title: 'Reports & Analytics',
    description: 'Review execution history and operational insights.',
    cards: ['32 reports generated', '7 day reporting window', '4 agent categories'],
  },
  Settings: {
    icon: LockKeyhole,
    title: 'Workspace Settings',
    description: 'Manage your workspace preferences and integrations.',
    cards: ['Workspace profile', 'API configuration', 'Security preferences'],
  },
}

function Placeholder({ page, onNavigate }) {
  const meta = pageMeta[page] || pageMeta['AI Agents']
  const Icon = meta.icon

  return (
    <div className="page-content">
      <div className="welcome-row">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-dot" /> NEXORA WORKSPACE
          </div>
          <h1>{meta.title}</h1>
          <p>{meta.description}</p>
        </div>

        {page === 'AI Chat' && (
          <button
            className="primary-button"
            onClick={() => onNavigate('AI Agents')}
          >
            <Bot size={16} /> Browse agents
          </button>
        )}
      </div>

      {page === 'AI Chat' ? (
        <div className="panel chat-placeholder">
          <div className="chat-orb"><Sparkles size={27} /></div>
          <h2>What would you like to get done?</h2>
          <p>
            Describe a task and NEXORA will help identify the right specialist.
          </p>
          <div className="chat-input">
            <input placeholder="e.g. Review these server logs for suspicious activity..." />
            <button onClick={() => alert('Connect an LLM provider to enable AI task execution. See backend/.env.example.')}>
              Send <span>↗</span>
            </button>
          </div>
          <div className="suggestion-row">
            <button onClick={() => onNavigate('Cybersecurity')}>
              <ShieldCheck size={14} /> Review security events
            </button>
            <button onClick={() => onNavigate('Startup Lab')}>
              <Network size={14} /> Research a market
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="placeholder-stats">
            {meta.cards.map((card, index) => (
              <div className="stat-card" key={card}>
                <div className="stat-icon violet">
                  <Icon size={18} />
                </div>
                <div className="stat-label">{card}</div>
                <strong className="placeholder-number">
                  {['08', '03', '12K'][index]}
                </strong>
              </div>
            ))}
          </div>

          <div className="panel coming-panel">
            <div className="coming-icon"><Icon size={24} /></div>
            <h2>{page} module</h2>
            <p>
              This module is scaffolded in the NEXORA workspace. The next
              development stage will connect it to the FastAPI backend and
              persistent SQLite data.
            </p>
            <button
              className="secondary-button"
              onClick={() => onNavigate('Overview')}
            >
              Return to overview
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default function App() {
  const [active, setActive] = useState('Overview')
  const [user, setUser] = useState(null)
  const [checkingAuth, setCheckingAuth] = useState(true)

  useEffect(() => {
    let activeCheck = true

    async function checkSession() {
      const token = sessionStorage.getItem('nexora_token')

      if (!token) {
        if (activeCheck) setCheckingAuth(false)
        return
      }

      try {
        const currentUser = await getCurrentUser()
        if (activeCheck) setUser(currentUser)
      } catch {
        sessionStorage.removeItem('nexora_token')
        if (activeCheck) setUser(null)
      } finally {
        if (activeCheck) setCheckingAuth(false)
      }
    }

    checkSession()

    return () => {
      activeCheck = false
    }
  }, [])

  function handleAuthenticated(authenticatedUser) {
    setUser(authenticatedUser)
    setActive('Overview')
  }

  async function handleLogout() {
    try {
      await logoutUser()
    } catch (error) {
      console.error('Logout request failed:', error)
    } finally {
      sessionStorage.removeItem('nexora_token')
      setUser(null)
      setActive('Overview')
    }
  }

  if (checkingAuth) {
    return <div className="auth-loading">Loading NEXORA...</div>
  }

  if (!user) {
    return <Auth onAuthenticated={handleAuthenticated} />
  }

  return (
    <div className="app-shell">
      <Sidebar active={active} onNavigate={setActive} user={user} onLogout={handleLogout} />

      <main className="main-area">
        <Topbar
          page={active}
          onNavigate={setActive}
          user={user}
          onLogout={handleLogout}
        />

        {active === 'Overview' ? (
          user.role === 'admin'
            ? <Dashboard onNavigate={setActive} user={user} />
            : <EmployeeDashboard user={user} onNavigate={setActive} />
        ) : active === 'Employees' && user.role === 'admin' ? (
          <Employees />
        ) : active === 'AI Agents' ? (
          <Agents />
        ) : active === 'AI Chat' ? (
          <AIChat />
        ) : (
          <Placeholder page={active} onNavigate={setActive} />
        )}
      </main>
    </div>
  )
}
