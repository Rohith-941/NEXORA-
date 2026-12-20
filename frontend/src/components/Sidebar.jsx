
import { useState, useEffect } from 'react'

import {
  Activity,
  Bot,
  BriefcaseBusiness,
  ChevronDown,
  CircleHelp,
  Command,
  LayoutDashboard,
  LogOut,
  LockKeyhole,
  Network,
  Settings2,
  ShieldCheck,
  Sparkles,
  Workflow,
  User,
  X,
} from 'lucide-react'

const groups = [
  {
    label: 'WORKSPACE',
    items: [
      { id: 'Overview', icon: LayoutDashboard },
      { id: 'AI Agents', icon: Bot, count: '8' },
      { id: 'Workflows', icon: Workflow },
      { id: 'AI Chat', icon: Sparkles },
    ],
  },
  {
    label: 'INTELLIGENCE',
    items: [
      { id: 'Cybersecurity', icon: ShieldCheck },
      { id: 'Business Ops', icon: BriefcaseBusiness },
      { id: 'Startup Lab', icon: Network },
    ],
  },
  {
    label: 'MANAGEMENT',
    items: [
      { id: 'Reports', icon: Activity },
      { id: 'Settings', icon: Settings2 },
    ],
  },
]

export default function Sidebar({ active, onNavigate }) {
  const [profileOpen, setProfileOpen] = useState(false)

  useEffect(() => {
    const closeMenu = (event) => {
      if (event.key === 'Escape') setProfileOpen(false)
    }

    window.addEventListener('keydown', closeMenu)
    return () => window.removeEventListener('keydown', closeMenu)
  }, [])

  const goToSettings = () => {
    onNavigate('Settings')
    setProfileOpen(false)
  }

  return (
    <aside className="sidebar">

      {/* BRAND */}
      <div className="brand">
        <div className="brand-mark">
          <Command size={21} />
        </div>
        <div>
          <div className="brand-name">NEX<span>ORA</span></div>
          <div className="brand-sub">INTELLIGENCE PLATFORM</div>
        </div>
      </div>

      {/* WORKSPACE */}
      <button className="workspace-switch">
        <div className="workspace-avatar">N</div>
        <div className="workspace-copy">
          <b>Northstar Studio</b>
          <small>Free workspace</small>
        </div>
        <ChevronDown size={15} />
      </button>

      {/* NAVIGATION */}
      <div className="nav-scroll">
        {groups.map((group) => (
          <div className="nav-group" key={group.label}>
            <div className="nav-label">{group.label}</div>

            {group.items.map((item) => {
              const Icon = item.icon

              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`nav-item ${
                    active === item.id ? 'active' : ''
                  }`}
                >
                  <Icon size={17} />
                  <span>{item.id}</span>
                  {item.count && <em>{item.count}</em>}
                </button>
              )
            })}
          </div>
        ))}
      </div>

      {/* SIDEBAR BOTTOM */}
      <div className="sidebar-bottom">

        <div className="usage-card">
          <div className="usage-head">
            <span>AI usage</span>
            <span>68%</span>
          </div>

          <div className="usage-track">
            <div style={{ width: '68%' }} />
          </div>

          <small>6,820 of 10,000 credits used</small>

          <button onClick={() => onNavigate('Settings')}>
            View usage <span>↗</span>
          </button>
        </div>

        <button className="help-link">
          <CircleHelp size={16} />
          Help & documentation
        </button>

        {/* CLICKABLE PROFILE */}
        <div style={{ position: 'relative' }}>

          <button
            className="profile"
            onClick={() => setProfileOpen(!profileOpen)}
            aria-expanded={profileOpen}
            aria-label="Open account menu"
            style={{
              width: '100%',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <div className="profile-avatar">RV</div>

            <div className="profile-copy">
              <b>Rohith Veera</b>
              <small>Administrator</small>
            </div>

            <span className="profile-dots">•••</span>
          </button>

          {profileOpen && (
            <div
              style={{
                position: 'absolute',
                bottom: '65px',
                left: 0,
                width: '100%',
                background: '#171722',
                border: '1px solid #343447',
                borderRadius: '12px',
                padding: '10px',
                zIndex: 1200,
                boxShadow: '0 10px 30px rgba(0,0,0,0.45)',
              }}
            >
              <div
                style={{
                  padding: '10px',
                  borderBottom: '1px solid #343447',
                  marginBottom: '8px',
                }}
              >
                <b style={{ color: '#fff' }}>Rohith Veera</b>
                <small
                  style={{
                    display: 'block',
                    color: '#999',
                    marginTop: '4px',
                  }}
                >
                  Personal Account
                </small>
              </div>

              <button
                onClick={goToSettings}
                style={menuItemStyle}
              >
                <User size={16} /> My Profile
              </button>

              <button
                onClick={goToSettings}
                style={menuItemStyle}
              >
                <LockKeyhole size={16} /> Account Settings
              </button>

              <button
                onClick={() => setProfileOpen(false)}
                style={menuItemStyle}
              >
                <LogOut size={16} /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}

const menuItemStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  width: '100%',
  padding: '11px',
  color: '#ddd',
  background: 'transparent',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  textAlign: 'left',
}

