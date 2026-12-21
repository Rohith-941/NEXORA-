import { useEffect, useState } from 'react'
import { Users, UserPlus, RefreshCw, Mail, ShieldCheck, Phone, BriefcaseBusiness } from 'lucide-react'
import { getEmployees, createEmployee } from '../lib/api'

const emptyForm = {
  name: '',
  employee_id: '',
  email: '',
  phone: '',
  department: '',
  designation: '',
  password: '',
}

export default function Employees() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [form, setForm] = useState(emptyForm)

  async function loadEmployees() {
    setLoading(true)
    setError('')
    try {
      setEmployees(await getEmployees())
    } catch (err) {
      setError(err.message || 'Unable to load employees.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadEmployees()
  }, [])

  function updateField(event) {
    setForm(previous => ({ ...previous, [event.target.name]: event.target.value }))
  }

  async function handleCreate(event) {
    event.preventDefault()
    setSaving(true)
    setError('')
    setSuccess('')

    try {
      await createEmployee(form)
      setForm(emptyForm)
      setSuccess('Employee account created successfully.')
      await loadEmployees()
    } catch (err) {
      setError(err.message || 'Unable to create employee.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="page-content">
      <section className="welcome-row">
        <div>
          <div className="eyebrow"><span className="eyebrow-dot" /> ADMINISTRATION</div>
          <h1>Employee Management</h1>
          <p>Create employee accounts and manage your organization's workforce.</p>
        </div>
        <button className="secondary-button" onClick={loadEmployees}>
          <RefreshCw size={16} /> Refresh
        </button>
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon violet"><Users size={18} /></div>
          <div className="stat-label">Registered employees</div>
          <div className="stat-bottom"><strong>{employees.length}</strong></div>
        </div>
      </section>

      <section className="dashboard-grid">
        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Create employee account</h3>
              <p>New accounts receive employee permissions.</p>
            </div>
            <UserPlus size={20} />
          </div>

          <form onSubmit={handleCreate} className="employee-form">
            <label>Full name</label>
            <input name="name" required minLength={2} maxLength={100} value={form.name} onChange={updateField} placeholder="Employee full name" />

            <label>Employee ID</label>
            <input name="employee_id" required minLength={2} maxLength={50} value={form.employee_id} onChange={updateField} placeholder="e.g. NX-1001" />

            <label>Email address</label>
            <input name="email" required type="email" value={form.email} onChange={updateField} placeholder="employee@company.com" />

            <label>Phone number</label>
            <input name="phone" required type="tel" minLength={7} maxLength={30} value={form.phone} onChange={updateField} placeholder="Employee phone number" />

            <label>Department</label>
            <input name="department" required minLength={2} maxLength={100} value={form.department} onChange={updateField} placeholder="e.g. Cybersecurity" />

            <label>Job designation</label>
            <input name="designation" required minLength={2} maxLength={100} value={form.designation} onChange={updateField} placeholder="e.g. Security Analyst" />

            <label>Temporary password</label>
            <input name="password" required type="password" minLength={8} maxLength={128} value={form.password} onChange={updateField} placeholder="At least 8 characters" />

            {error && <p className="form-error">{error}</p>}
            {success && <p className="form-success">{success}</p>}

            <button className="primary-button" type="submit" disabled={saving}>
              <UserPlus size={16} />
              {saving ? 'Creating...' : 'Create employee'}
            </button>
          </form>
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Registered employees</h3>
              <p>Employee accounts and professional details.</p>
            </div>
            <Users size={20} />
          </div>

          {loading ? (
            <p>Loading employees...</p>
          ) : employees.length === 0 ? (
            <div className="coming-panel">
              <div className="coming-icon"><Users size={24} /></div>
              <h2>No employees yet</h2>
              <p>Create your first employee account using the form.</p>
            </div>
          ) : (
            <div className="agent-list">
              {employees.map(employee => (
                <div className="agent-row" key={employee.id}>
                  <div className="agent-icon violet"><Users size={18} /></div>
                  <div className="agent-info">
                    <b>{employee.name}</b>
                    <span>Employee ID: {employee.employee_id || 'Not provided'}</span>
                    <span><Mail size={12} /> {employee.email}</span>
                    <span><Phone size={12} /> {employee.phone || 'Not provided'}</span>
                    <span><BriefcaseBusiness size={12} /> {employee.department || 'Department not provided'} · {employee.designation || 'Designation not provided'}</span>
                  </div>
                  <div className="status status-active">
                    <ShieldCheck size={13} /> Employee
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
