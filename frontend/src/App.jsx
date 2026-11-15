import { useMemo, useState } from 'react'
import './App.css'

const startingEnrollments = [
  { id: 1, name: 'Aarav Sharma', email: 'aarav@example.com', course: 'Computer Science', date: 'Nov 15, 2026', status: 'Enrolled' },
  { id: 2, name: 'Maya Patel', email: 'maya@example.com', course: 'Business Administration', date: 'Nov 14, 2026', status: 'Pending' },
  { id: 3, name: 'Rohan Kumar', email: 'rohan@example.com', course: 'Data Science', date: 'Nov 13, 2026', status: 'Enrolled' },
  { id: 4, name: 'Anaya Singh', email: 'anaya@example.com', course: 'Computer Science', date: 'Nov 12, 2026', status: 'Pending' },
]

const courses = ['Computer Science', 'Business Administration', 'Data Science']

function App() {
  const [enrollments, setEnrollments] = useState(startingEnrollments)
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', course: courses[0] })

  const visibleEnrollments = useMemo(() => {
    const query = search.toLowerCase()
    return enrollments.filter((item) =>
      `${item.name} ${item.email} ${item.course} ${item.status}`
        .toLowerCase()
        .includes(query),
    )
  }, [enrollments, search])

  function addEnrollment(event) {
    event.preventDefault()
    const newEnrollment = {
      id: Date.now(),
      ...form,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      status: 'Pending',
    }
    setEnrollments([newEnrollment, ...enrollments])
    setForm({ name: '', email: '', course: courses[0] })
    setShowForm(false)
  }

  const enrolledCount = enrollments.filter((item) => item.status === 'Enrolled').length
  const pendingCount = enrollments.filter((item) => item.status === 'Pending').length

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">S</div>
          <span>Campus<span className="brand-light">Flow</span></span>
        </div>

        <p className="nav-label">WORKSPACE</p>
        <nav>
          <a className="nav-item active" href="#overview"><span>▦</span> Overview</a>
          <a className="nav-item" href="#enrollments"><span>▤</span> Enrollments</a>
          <a className="nav-item" href="#courses"><span>▣</span> Courses</a>
          <a className="nav-item" href="#students"><span>♙</span> Students</a>
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">?</div>
            <strong>Need a hand?</strong>
            <p>Manage your student records from one place.</p>
          </div>
          <div className="profile">
            <div className="avatar">AD</div>
            <div><strong>Admin User</strong><small>Administrator</small></div>
            <span className="profile-menu">···</span>
          </div>
        </div>
      </aside>

      <main className="main-content" id="overview">
        <header className="topbar">
          <div className="breadcrumbs">Workspace <span>/</span> <strong>Overview</strong></div>
          <div className="topbar-right"><span className="today">Sunday, November 15</span><div className="avatar small">AD</div></div>
        </header>

        <section className="page-heading">
          <div>
            <p className="eyebrow">STUDENT MANAGEMENT</p>
            <h1>Enrollment overview</h1>
            <p className="subtitle">Track students and keep course enrollment organized.</p>
          </div>
          <button className="primary-button" onClick={() => setShowForm(true)}>
            <span>＋</span> Add enrollment
          </button>
        </section>

        <section className="stats-grid">
          <article className="stat-card">
            <div className="stat-top"><span>Total students</span><span className="stat-icon blue">♙</span></div>
            <strong>{enrollments.length}</strong><small className="stat-note">In your enrollment list</small>
          </article>
          <article className="stat-card">
            <div className="stat-top"><span>Enrolled</span><span className="stat-icon green">✓</span></div>
            <strong>{enrolledCount}</strong><small className="stat-note">Confirmed enrollments</small>
          </article>
          <article className="stat-card">
            <div className="stat-top"><span>Pending review</span><span className="stat-icon amber">◷</span></div>
            <strong>{pendingCount}</strong><small className="stat-note">Awaiting confirmation</small>
          </article>
          <article className="stat-card">
            <div className="stat-top"><span>Available courses</span><span className="stat-icon violet">▣</span></div>
            <strong>{courses.length}</strong><small className="stat-note">Courses accepting students</small>
          </article>
        </section>

        <section className="panel" id="enrollments">
          <div className="panel-heading">
            <div><h2>Recent enrollments</h2><p>Review and manage student course requests.</p></div>
            <label className="search-box"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search students..." /></label>
          </div>

          <div className="table-wrap">
            <table>
              <thead><tr><th>STUDENT</th><th>COURSE</th><th>DATE</th><th>STATUS</th><th></th></tr></thead>
              <tbody>
                {visibleEnrollments.map((item) => (
                  <tr key={item.id}>
                    <td><div className="student-cell"><div className="student-avatar">{item.name.split(' ').map((part) => part[0]).join('')}</div><div><strong>{item.name}</strong><small>{item.email}</small></div></div></td>
                    <td>{item.course}</td>
                    <td>{item.date}</td>
                    <td><span className={`status ${item.status.toLowerCase()}`}><i />{item.status}</span></td>
                    <td><button className="more-button" aria-label={`More options for ${item.name}`}>···</button></td>
                  </tr>
                ))}
                {visibleEnrollments.length === 0 && <tr><td className="empty-row" colSpan="5">No matching enrollments found.</td></tr>}
              </tbody>
            </table>
          </div>
          <div className="panel-footer">Showing <strong>{visibleEnrollments.length}</strong> of <strong>{enrollments.length}</strong> enrollments</div>
        </section>

        <footer className="footer">CampusFlow <span>•</span> Student enrollment dashboard</footer>
      </main>

      {showForm && (
        <div className="modal-backdrop" onClick={() => setShowForm(false)}>
          <section className="modal" role="dialog" aria-modal="true" aria-labelledby="form-title" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowForm(false)} aria-label="Close">×</button>
            <p className="eyebrow">NEW STUDENT</p>
            <h2 id="form-title">Add enrollment</h2>
            <p className="subtitle">Enter the student details and choose a course.</p>
            <form onSubmit={addEnrollment}>
              <label>Student name<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="e.g. Sam Lee" /></label>
              <label>Email address<input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="student@example.com" /></label>
              <label>Course<select value={form.course} onChange={(event) => setForm({ ...form, course: event.target.value })}>{courses.map((course) => <option key={course}>{course}</option>)}</select></label>
              <div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setShowForm(false)}>Cancel</button><button className="primary-button" type="submit">Add student</button></div>
            </form>
          </section>
        </div>
      )}
    </div>
  )
}

export default App
