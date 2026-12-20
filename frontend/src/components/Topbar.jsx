import { useEffect, useState } from 'react'
import {
  Bell, ChevronRight, ChevronDown, Search, X,
  User, Settings, LogOut,
} from 'lucide-react'

const pages = [
  'Overview', 'AI Agents', 'Cybersecurity', 'Business Ops',
  'Startup Lab', 'Workflows', 'AI Chat', 'Reports', 'Settings',
]

const profileItemStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  width: '100%',
  padding: '11px',
  color: '#ddd',
  background: 'transparent',
  border: 'none',
  cursor: 'pointer',
  textAlign: 'left',
  borderRadius: '8px',
}

export default function Topbar({ page, onNavigate, user, onLogout }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [profileOpen, setProfileOpen] = useState(false)

  useEffect(() => {
    const handleKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setProfileOpen(false)
        setOpen(true)
      }
      if (event.key === 'Escape') {
        setOpen(false)
        setProfileOpen(false)
      }
    }

    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  const results = pages.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  )

  const selectPage = (item) => {
    onNavigate(item)
    setOpen(false)
    setQuery('')
  }

  const navigateProfile = (item) => {
    onNavigate(item)
    setProfileOpen(false)
  }

  const initials = (user?.name || 'NEXORA')
    .split(' ')
    .map(part => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <>
      <header className="topbar">
        <div className="crumb">
          <span>Workspace</span>
          <ChevronRight size={14} />
          <b>{page}</b>
        </div>

        <div className="top-actions">
          <button
            className="search-trigger"
            onClick={() => {
              setProfileOpen(false)
              setOpen(true)
            }}
          >
            <Search size={15} />
            <span>Search anything...</span>
            <kbd>⌘ K</kbd>
          </button>

          <button className="icon-button notification" aria-label="Notifications">
            <Bell size={18} />
            <i />
          </button>

          <div className="top-divider" />

          <div style={{ position: 'relative' }}>
            <button
              className="top-avatar"
              onClick={() => {
                setOpen(false)
                setProfileOpen(!profileOpen)
              }}
              aria-label="Open profile menu"
              aria-expanded={profileOpen}
            >
              {initials} <ChevronDown size={12} />
            </button>

            {profileOpen && (
              <div
                style={{
                  position: 'absolute',
                  right: 0,
                  top: '45px',
                  width: '250px',
                  background: '#15151f',
                  border: '1px solid #343447',
                  borderRadius: '12px',
                  padding: '10px',
                  zIndex: 1100,
                  boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
                }}
              >
                <div
                  style={{
                    padding: '10px',
                    borderBottom: '1px solid #343447',
                    marginBottom: '8px',
                  }}
                >
                  <strong style={{ color: '#fff' }}>
                    {user?.name || 'NEXORA User'}
                  </strong>
                  <p style={{
                    color: '#999',
                    fontSize: '12px',
                    marginTop: '4px',
                    wordBreak: 'break-word',
                  }}>
                    {user?.email || ''}
                  </p>
                </div>

                <button
                  style={profileItemStyle}
                  onClick={() => navigateProfile('Settings')}
                >
                  <User size={16} />
                  My Profile
                </button>

                <button
                  style={profileItemStyle}
                  onClick={() => navigateProfile('Settings')}
                >
                  <Settings size={16} />
                  Account Settings
                </button>

                <button
                  style={{ ...profileItemStyle, color: '#ff929f' }}
                  onClick={() => {
                    setProfileOpen(false)
                    onLogout?.()
                  }}
                >
                  <LogOut size={16} />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {open && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.65)',
            zIndex: 1000,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-start',
            paddingTop: '15vh',
          }}
          onClick={() => setOpen(false)}
        >
          <div
            style={{
              width: 'min(500px, 90vw)',
              background: '#15151f',
              border: '1px solid #343447',
              borderRadius: '14px',
              padding: '18px',
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <div style={{
              display: 'flex',
              gap: '10px',
              alignItems: 'center',
            }}>
              <Search size={18} />
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search NEXORA pages..."
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: 'white',
                  fontSize: '15px',
                  padding: '10px',
                }}
              />
              <button
                onClick={() => {
                  setOpen(false)
                  setQuery('')
                }}
                aria-label="Close search"
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ marginTop: '14px' }}>
              {results.length > 0 ? (
                results.map((item) => (
                  <button
                    key={item}
                    onClick={() => selectPage(item)}
                    style={{
                      display: 'block',
                      width: '100%',
                      textAlign: 'left',
                      padding: '12px',
                      border: 'none',
                      borderRadius: '8px',
                      background: 'transparent',
                      color: 'white',
                      cursor: 'pointer',
                    }}
                  >
                    {item}
                  </button>
                ))
              ) : (
                <p style={{ color: '#aaa', padding: '10px' }}>
                  No matching pages found.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
