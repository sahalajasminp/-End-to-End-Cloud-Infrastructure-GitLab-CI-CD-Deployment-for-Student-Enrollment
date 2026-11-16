import { useEffect, useMemo, useState } from 'react'
import './App.css'

const fallbackEnrollments = [
  { id: 1, name: 'Aarav Sharma', email: 'aarav@example.com', course: 'Computer Science', date: 'Nov 15, 2026', status: 'Enrolled' },
  { id: 2, name: 'Maya Patel', email: 'maya@example.com', course: 'Business Administration', date: 'Nov 14, 2026', status: 'Pending' },
  { id: 3, name: 'Rohan Kumar', email: 'rohan@example.com', course: 'Data Science', date: 'Nov 13, 2026', status: 'Enrolled' },
]

const fallbackCourses = [
  { id: 1, code: 'CS101', title: 'Computer Science', instructor: 'Dr. Nair', credits: 4 },
  { id: 2, code: 'BA201', title: 'Business Administration', instructor: 'Prof. Menon', credits: 3 },
  { id: 3, code: 'DS301', title: 'Data Science', instructor: 'Dr. Verma', credits: 4 },
]

function App() {
  const [activeTab, setActiveTab] = useState('overview')
  const [enrollments, setEnrollments] = useState(fallbackEnrollments)
  const [students, setStudents] = useState([])
  const [courses, setCourses] = useState(fallbackCourses)
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', course: 'Computer Science' })
  const [aiOpen, setAiOpen] = useState(false)
  const [aiInput, setAiInput] = useState('')
  const [aiLoading, setAiLoading] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Hi! I am CampusFlow AI. Ask me anything about students, courses, or enrollments.' },
  ])

  useEffect(() => {
    fetch('/api/students').then((r) => (r.ok ? r.json() : [])).then((d) => Array.isArray(d) && d.length > 0 && setStudents(d)).catch(() => {})
    fetch('/api/courses').then((r) => (r.ok ? r.json() : [])).then((d) => Array.isArray(d) && d.length > 0 && setCourses(d)).catch(() => {})
    fetch('/api/enrollments').then((r) => (r.ok ? r.json() : [])).then((d) => Array.isArray(d) && d.length > 0 && setEnrollments(d)).catch(() => {})
  }, [])

  const visibleEnrollments = useMemo(() => {
    const q = search.toLowerCase()
    return enrollments.filter((i) => `${i.name || i.studentName || ''} ${i.email || ''} ${i.course || i.courseName || ''} ${i.status || ''}`.toLowerCase().includes(q))
  }, [enrollments, search])

  const studentList = useMemo(() => {
    if (students.length > 0) return students
    const seen = new Map()
    enrollments.forEach((e) => {
      const key = e.email || e.name
      if (key && !seen.has(key)) seen.set(key, { id: e.id, name: e.name, email: e.email, course: e.course })
    })
    return Array.from(seen.values())
  }, [students, enrollments])

  async function addEnrollment(e) {
    e.preventDefault()
    const item = { id: Date.now(), ...form, date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), status: 'Pending' }
    setEnrollments([item, ...enrollments])
    setForm({ name: '', email: '', course: courses[0]?.title || courses[0]?.name || 'Computer Science' })
    setShowForm(false)
    try { await fetch('/api/enrollments', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(item) }) } catch {}
  }

  async function askAi(e) {
    e.preventDefault()
    const question = aiInput.trim()
    if (!question || aiLoading) return
    setMessages((prev) => [...prev, { role: 'user', text: question }])
    setAiInput('')
    setAiLoading(true)
    try {
      const res = await fetch('/api/ai/ask', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question }) })
      const data = await res.json()
      setMessages((prev) => [...prev, { role: 'ai', text: data.answer || data.detail || 'No response from AI service.' }])
    } catch {
      setMessages((prev) => [...prev, { role: 'ai', text: 'Could not reach AI service. Check GEMINI_API_KEY and pod logs.' }])
    } finally { setAiLoading(false) }
  }

  const enrolledCount = enrollments.filter((i) => (i.status || '').toLowerCase() === 'enrolled').length
  const pendingCount = enrollments.filter((i) => (i.status || '').toLowerCase() === 'pending').length
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark">S</div><span>Campus<span className="brand-light">Flow</span></span></div>
        <p className="nav-label">WORKSPACE</p>
        <nav>
          {['overview', 'enrollments', 'courses', 'students'].map((tab) => (
            <button key={tab} type="button" className={`nav-item ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)} style={{ width: '100%', background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer', textTransform: 'capitalize' }}>
              <span>{tab === 'overview' ? '▦' : tab === 'enrollments' ? '▤' : tab === 'courses' ? '▣' : '♙'}</span> {tab}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card" onClick={() => setAiOpen(true)} style={{ cursor: 'pointer' }}><div className="help-icon">✦</div><strong>CampusFlow AI</strong><p>Ask AI about students, courses, or enrollments.</p></div>
          <div className="profile"><div className="avatar">AD</div><div><strong>Admin User</strong><small>Administrator</small></div><span className="profile-menu">···</span></div>
        </div>
      </aside>
      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumbs">Workspace <span>/</span> <strong style={{ textTransform: 'capitalize' }}>{activeTab}</strong></div>
          <div className="topbar-right"><button type="button" className="secondary-button" onClick={() => setAiOpen(!aiOpen)} style={{ marginRight: '12px' }}>✦ Ask AI</button><div className="avatar small">AD</div></div>
        </header>
        {activeTab === 'overview' && (
          <>
            <section className="page-heading">
              <div><p className="eyebrow">STUDENT MANAGEMENT</p><h1>Enrollment overview</h1><p className="subtitle">Track students and keep course enrollment organized.</p></div>
              <button className="primary-button" onClick={() => setShowForm(true)}><span>＋</span> Add enrollment</button>
            </section>
            <section className="stats-grid">
              <article className="stat-card"><div className="stat-top"><span>Total students</span><span className="stat-icon blue">♙</span></div><strong>{studentList.length}</strong><small className="stat-note">Registered students</small></article>
              <article className="stat-card"><div className="stat-top"><span>Enrolled</span><span className="stat-icon green">✓</span></div><strong>{enrolledCount}</strong><small className="stat-note">Confirmed enrollments</small></article>
              <article className="stat-card"><div className="stat-top"><span>Pending review</span><span className="stat-icon amber">◷</span></div><strong>{pendingCount}</strong><small className="stat-note">Awaiting confirmation</small></article>
              <article className="stat-card"><div className="stat-top"><span>Available courses</span><span className="stat-icon violet">▣</span></div><strong>{courses.length}</strong><small className="stat-note">Courses accepting students</small></article>
            </section>
          </>
        )}
        {(activeTab === 'overview' || activeTab === 'enrollments') && (
          <section className="panel">
            <div className="panel-heading"><div><h2>{activeTab === 'overview' ? 'Recent enrollments' : 'All enrollments'}</h2><p>Review and manage student course requests.</p></div><label className="search-box"><span>⌕</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search students..." /></label></div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>STUDENT</th><th>COURSE</th><th>DATE</th><th>STATUS</th><th></th></tr></thead>
                <tbody>
                  {visibleEnrollments.map((item, idx) => {
                    const name = item.name || item.studentName || 'Student'
                    const st = item.status || 'Enrolled'
                    return (<tr key={item.id || idx}><td><div className="student-cell"><div className="student-avatar">{name[0]}</div><div><strong>{name}</strong><small>{item.email || ''}</small></div></div></td><td>{item.course || item.courseName || 'General'}</td><td>{item.date || 'Nov 2026'}</td><td><span className={`status ${st.toLowerCase()}`}><i />{st}</span></td><td><button className="more-button">···</button></td></tr>)
                  })}
                  {visibleEnrollments.length === 0 && <tr><td className="empty-row" colSpan="5">No matching enrollments found.</td></tr>}
                </tbody>
              </table>
            </div>
            <div className="panel-footer">Showing <strong>{visibleEnrollments.length}</strong> of <strong>{enrollments.length}</strong> enrollments</div>
          </section>
        )}
        {activeTab === 'courses' && (
          <section className="panel">
            <div className="panel-heading"><div><h2>Available Courses</h2><p>Courses loaded from course-service.</p></div></div>
            <div className="table-wrap"><table><thead><tr><th>CODE</th><th>COURSE TITLE</th><th>INSTRUCTOR</th><th>CREDITS</th></tr></thead><tbody>{courses.map((c, idx) => (<tr key={c.id || idx}><td><strong>{c.code || `CRS-${idx + 101}`}</strong></td><td>{c.title || c.name || c}</td><td>{c.instructor || 'Faculty'}</td><td>{c.credits || 3}</td></tr>))}</tbody></table></div>
          </section>
        )}
        {activeTab === 'students' && (
          <section className="panel">
            <div className="panel-heading"><div><h2>Students Directory</h2><p>Students loaded from student-service.</p></div></div>
            <div className="table-wrap"><table><thead><tr><th>NAME</th><th>EMAIL</th><th>DEPARTMENT / COURSE</th></tr></thead><tbody>{studentList.map((s, idx) => (<tr key={s.id || idx}><td><strong>{s.name || s.fullName || 'Student'}</strong></td><td>{s.email || '—'}</td><td>{s.department || s.course || 'General'}</td></tr>))}</tbody></table></div>
          </section>
        )}
        <footer className="footer">CampusFlow <span>•</span> Student enrollment dashboard</footer>
      </main>
      {showForm && (
        <div className="modal-backdrop" onClick={() => setShowForm(false)}>
          <section className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowForm(false)}>×</button>
            <p className="eyebrow">NEW STUDENT</p><h2>Add enrollment</h2><p className="subtitle">Enter the student details and choose a course.</p>
            <form onSubmit={addEnrollment}>
              <label>Student name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Sam Lee" /></label>
              <label>Email address<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="student@example.com" /></label>
              <label>Course<select value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })}>{courses.map((c, i) => { const l = c.title || c.name || c; return <option key={c.id || i} value={l}>{l}</option> })}</select></label>
              <div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setShowForm(false)}>Cancel</button><button className="primary-button" type="submit">Add student</button></div>
            </form>
          </section>
        </div>
      )}
      {!aiOpen ? (
        <button type="button" onClick={() => setAiOpen(true)} style={{ position: 'fixed', bottom: '24px', right: '24px', backgroundColor: '#4f46e5', color: '#fff', border: 'none', borderRadius: '999px', padding: '14px 22px', fontWeight: 600, boxShadow: '0 10px 25px rgba(79,70,229,0.35)', cursor: 'pointer', zIndex: 1000 }}>✦ Ask CampusFlow AI</button>
      ) : (
        <div style={{ position: 'fixed', bottom: '24px', right: '24px', width: '360px', maxWidth: '90vw', backgroundColor: '#fff', borderRadius: '16px', boxShadow: '0 20px 40px rgba(15,23,42,0.2)', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', overflow: 'hidden', zIndex: 1000 }}>
          <div style={{ padding: '14px 16px', backgroundColor: '#1e1b4b', color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><strong>✦ CampusFlow AI Assistant</strong><button type="button" onClick={() => setAiOpen(false)} style={{ background: 'none', border: 'none', color: '#fff', fontSize: '18px', cursor: 'pointer' }}>×</button></div>
          <div style={{ padding: '14px', height: '260px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px', backgroundColor: '#f8fafc' }}>
            {messages.map((m, i) => (<div key={i} style={{ alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start', backgroundColor: m.role === 'user' ? '#4f46e5' : '#fff', color: m.role === 'user' ? '#fff' : '#1e293b', padding: '10px 14px', borderRadius: '12px', fontSize: '13px', maxWidth: '85%', border: m.role === 'ai' ? '1px solid #e2e8f0' : 'none' }}>{m.text}</div>))}
            {aiLoading && <div style={{ fontSize: '12px', color: '#64748b' }}>Thinking...</div>}
          </div>
          <form onSubmit={askAi} style={{ display: 'flex', borderTop: '1px solid #e2e8f0', padding: '8px', backgroundColor: '#fff' }}>
            <input value={aiInput} onChange={(e) => setAiInput(e.target.value)} placeholder="Ask about students or courses..." style={{ flex: 1, border: 'none', outline: 'none', padding: '8px', fontSize: '13px' }} />
            <button type="submit" disabled={aiLoading} style={{ backgroundColor: '#4f46e5', color: '#fff', border: 'none', borderRadius: '8px', padding: '8px 14px', fontWeight: 600, cursor: 'pointer' }}>Send</button>
          </form>
        </div>
      )}
    </div>
  )
}

export default App
