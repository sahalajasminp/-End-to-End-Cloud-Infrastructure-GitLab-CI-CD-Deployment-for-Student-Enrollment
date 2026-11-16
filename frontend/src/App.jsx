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
