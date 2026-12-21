import { useState, useEffect } from 'react'
import {
  Activity, Bot, BriefcaseBusiness, ChevronDown, CircleHelp,
  Command, LayoutDashboard, LockKeyhole, Network, Settings2,
  ShieldCheck, Sparkles, Workflow, User, Users, LogOut,
  ClipboardList, BarChart3,
} from 'lucide-react'

const adminGroups = [
  {
    label: 'ADMINISTRATION',
    items: [
      { id: 'Overview', icon: LayoutDashboard },
      { id: 'Employees', icon: Users },
      { id: 'AI Agents', icon: Bot },
      { id: 'Workflows', icon: Workflow },
    ],
  },
  {
    label: 'INTELLIGENCE',
    items: [
      { id: 'Cybersecurity', icon: ShieldCheck },
      { id: 'Business Ops', icon: BriefcaseBusiness },
      { id: 'Startup Lab', icon: Network },
      { id: 'AI Chat', icon: Sparkles },
    ],
  },
  {
    label: 'MANAGEMENT',
    items: [
      { id: 'Reports', icon: BarChart3 },
      { id: 'Settings', icon: Settings2 },
    ],
  },
]

const employeeGroups = [
  {
    label: 'MY WORKSPACE',
    items: [
      { id: 'Overview', icon: LayoutDashboard },
      { id: 'My Tasks', icon: ClipboardList },
      { id: 'AI Chat', icon: Sparkles },
      { id: 'AI Agents', icon: Bot },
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
    label: 'ACCOUNT',
    items: [{ id: 'Settings', icon: Settings2 }],
  },
]

export default function Sidebar({ active, onNavigate, user, onLogout }) {
  const [profileOpen, setProfileOpen] = useState(false)

  useEffect(() => {
    const closeMenu = (event) => {
      if (event.key === 'Escape') setProfileOpen(false)
    }
    window.addEventListener('keydown', closeMenu)
    return () => window.removeEventListener('keydown', closeMenu)
  }, [])

  const isAdmin = user?.role === 'admin'
  const groups = isAdmin ? adminGroups : employeeGroups
  const displayName = user?.name || 'NEXORA User'
  const roleLabel = isAdmin ? 'Administrator' : 'Employee'
  const initials = displayName
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const goToSettings = () => {
    onNavigate('Settings')
    setProfileOpen(false)
  }

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark"><Command size={21} /></div>
        <div>
          <div className="brand-name">NEX<span>ORA</span></div>
          <div className="brand-sub">INTELLIGENCE PLATFORM</div>
        </div>
      </div>

      <div className="workspace-switch">
        <div className="workspace-avatar">N</div>
        <div className="workspace-copy">
          <b>NEXORA Workspace</b>
          <small>{roleLabel} account</small>
        </div>
        <ChevronDown size={15} />
      </div>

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
                  className={`nav-item ${active === item.id ? 'active' : ''}`}
                >
                  <Icon size={17} />
                  <span>{item.id}</span>
                </button>
              )
            })}
          </div>
        ))}
      </div>

      <div className="sidebar-bottom">
        <div className="usage-card">
          <div className="usage-head">
            <span>AI usage</span>
            <span>68%</span>
          </div>
          <div className="usage-track"><div style={{ width: '68%' }} /></div>
          <small>6,820 of 10,000 credits used</small>
          <button onClick={() => onNavigate('Settings')}>
            View usage <span>↗</span>
          </button>
        </div>

        <button className="help-link">
          <CircleHelp size={16} />
          Help & documentation
        </button>

        <div style={{ position: 'relative' }}>
          <button
            className="profile"
            onClick={() => setProfileOpen(!profileOpen)}
            aria-expanded={profileOpen}
            aria-label="Open account menu"
            style={{ width: '100%', cursor: 'pointer', textAlign: 'left' }}
          >
            <div className="profile-avatar">{initials}</div>
            <div className="profile-copy">
              <b>{displayName}</b>
              <small>{roleLabel}</small>
            </div>
            <span className="profile-dots">•••</span>
          </button>

          {profileOpen && (
            <div style={menuStyle}>
              <div style={profileHeaderStyle}>
                <b style={{ color: '#fff' }}>{displayName}</b>
                <small style={{ display: 'block', color: '#999', marginTop: 4 }}>
                  {user?.email}
                </small>
                <small style={{ display: 'block', color: '#999', marginTop: 4 }}>
                  {roleLabel} account
                </small>
              </div>
              <button onClick={goToSettings} style={menuItemStyle}>
                <User size={16} /> My Profile
              </button>
              <button onClick={goToSettings} style={menuItemStyle}>
                <LockKeyhole size={16} /> Account Settings
              </button>
              <button
                onClick={() => {
                  setProfileOpen(false)
                  onLogout?.()
                }}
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

const menuStyle = {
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
}

const profileHeaderStyle = {
  padding: '10px',
  borderBottom: '1px solid #343447',
  marginBottom: '8px',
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
