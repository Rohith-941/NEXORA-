import { useState } from 'react'
import {
  Bot, ShieldCheck, Sparkles, Eye, EyeOff,
  ArrowRight, LockKeyhole, Mail, UserRound
} from 'lucide-react'
import { registerUser, loginUser, getCurrentUser } from '../lib/api'

export default function Auth({ onAuthenticated }) {
  const [mode, setMode] = useState('login')
  const [selectedRole, setSelectedRole] = useState('employee')
  const [name, setName] = useState('')
  const [employeeId, setEmployeeId] = useState('')
  const [phone, setPhone] = useState('')
  const [department, setDepartment] = useState('')
  const [designation, setDesignation] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (mode === 'register') {
        await registerUser({
          name, email, password,
          employee_id: employeeId,
          phone, department, designation
        })
      }

      const result = await loginUser({ email, password })
      sessionStorage.setItem('nexora_token', result.access_token)

      const user = await getCurrentUser()

      if (mode === 'login' && user.role !== selectedRole) {
        sessionStorage.removeItem('nexora_token')
        throw new Error(
          `This account is registered as ${user.role}. Please select the correct login type.`
        )
      }

      onAuthenticated(user)
    } catch (err) {
      sessionStorage.removeItem('nexora_token')
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-backdrop" />

      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-logo"><Bot size={25} /></div>
          <span>NEXORA</span>
          <span className="auth-brand-tag">AI OPERATING SYSTEM</span>
        </div>

        <div className="auth-heading">
          <div className="auth-eyebrow">
            <span className="eyebrow-dot" />
            INTELLIGENCE, CONNECTED
          </div>
          <h1>{mode === 'login' ? 'Welcome back.' : 'Create your workspace.'}</h1>
          <p>
            {mode === 'login'
              ? 'Sign in to continue to your intelligent workspace.'
              : 'Start coordinating your AI workforce with NEXORA.'}
          </p>
        </div>

        <div className="auth-tabs">
          <button
            type="button"
            className={mode === 'login' ? 'active' : ''}
            onClick={() => { setMode('login'); setError('') }}
          >
            Sign in
          </button>
          <button
            type="button"
            className={mode === 'register' ? 'active' : ''}
            onClick={() => { setMode('register'); setError('') }}
          >
            Create account
          </button>
        </div>

        {mode === 'login' && (
          <div className="auth-role-select">
            <p>Choose your workspace</p>
            <div className="auth-tabs">
              <button
                type="button"
                className={selectedRole === 'admin' ? 'active' : ''}
                onClick={() => { setSelectedRole('admin'); setError('') }}
              >
                <ShieldCheck size={15} /> Administrator
              </button>
              <button
                type="button"
                className={selectedRole === 'employee' ? 'active' : ''}
                onClick={() => { setSelectedRole('employee'); setError('') }}
              >
                <UserRound size={15} /> Employee
              </button>
            </div>
          </div>
        )}
        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === 'register' && (
            <label className="auth-field">
              <span>Full name</span>
              <div className="auth-input-wrap">
                <UserRound size={17} />
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  minLength={2}
                  required
                />
              </div>
            </label>
          )}

          {mode === 'register' && (
            <>
              <label className="auth-field">
                <span>Employee ID</span>
                <input value={employeeId} onChange={e => setEmployeeId(e.target.value)} placeholder="e.g. NX-1001" minLength={2} required />
              </label>
              <label className="auth-field">
                <span>Phone number</span>
                <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="Enter phone number" minLength={7} required />
              </label>
              <label className="auth-field">
                <span>Department</span>
                <input value={department} onChange={e => setDepartment(e.target.value)} placeholder="e.g. Cybersecurity" minLength={2} required />
              </label>
              <label className="auth-field">
                <span>Job designation</span>
                <input value={designation} onChange={e => setDesignation(e.target.value)} placeholder="e.g. Security Analyst" minLength={2} required />
              </label>
            </>
          )}
          <label className="auth-field">
            <span>Email address</span>
            <div className="auth-input-wrap">
              <Mail size={17} />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
          </label>

          <label className="auth-field">
            <span>Password</span>
            <div className="auth-input-wrap">
              <LockKeyhole size={17} />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                minLength={8}
                required
              />
              <button
                type="button"
                className="auth-eye"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </label>

          {error && <div className="auth-error">{error}</div>}

          <button className="auth-submit" type="submit" disabled={loading}>
            {loading
              ? 'Please wait...'
              : mode === 'login' ? 'Sign in to NEXORA' : 'Create account'}
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>

        <div className="auth-footer">
          <LockKeyhole size={13} />
          Secure authentication powered by NEXORA
        </div>
      </div>

      <div className="auth-side-panel">
        <div className="auth-side-glow" />
        <div className="auth-orb"><Sparkles size={35} /></div>
        <div className="auth-side-copy">
          <span>ONE PLATFORM. MULTIPLE INTELLIGENCES.</span>
          <h2>Your operations.<br />Powered by agents.</h2>
          <p>
            Bring cybersecurity analysis, business workflows and startup
            intelligence together in one coordinated AI workspace.
          </p>
        </div>

        <div className="auth-features">
          <div><ShieldCheck size={17} /><span>Cybersecurity</span></div>
          <div><Bot size={17} /><span>AI Agents</span></div>
          <div><Sparkles size={17} /><span>Startup Intelligence</span></div>
        </div>

        <div className="auth-side-bottom">
          <span>INTELLIGENT MULTI-AGENT SYSTEM</span>
          <span>VERSION 1.1</span>
        </div>
      </div>
    </div>
  )
}
