


import { useState, useEffect } from 'react'
import StudentForm from './components/StudentForm.jsx'
import StudentList from './components/StudentList.jsx'
import './App.css'

const sampleStudents = [
  { id: 'sample-1', name: 'Aarav Sharma', email: 'aarav@example.com', course: 'React' },
 
]

const emptyForm = { name: '', email: '', course: 'React' }

function loadStudents() {
  try {
    const saved = localStorage.getItem('students')
    return saved ? JSON.parse(saved) : sampleStudents
  } catch {
    return sampleStudents
  }
}

function App() {
  
  const [students, setStudents] = useState(loadStudents)
  const [formData, setFormData] = useState(emptyForm)
  const [editId, setEditId] = useState(null)
  const [error, setError] = useState('')

  // NEW  State 
  const [search, setSearch] = useState('')
  const [courseFilter, setCourseFilter] = useState('All')


  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students))
  }, [students])

  function handleChange(event) {
    const { name, value } = event.target
    setFormData({ ...formData, [name]: value })
  }

  function handleSubmit(event) {
    event.preventDefault() // stop the page from reloading

    const name = formData.name.trim()
    const email = formData.email.trim()

    if (name === '' || email === '') {
      setError('Please enter both a name and an email.')
      return
    }

    if (editId === null) {
      // ---------- CREATE ----------
      // Make a new student and add it to the end of the list.
      // crypto.randomUUID() gives every student a unique id.
      const newStudent = {
        id: crypto.randomUUID(),
        name,
        email,
        course: formData.course,
      }

      setStudents([...students, newStudent])
    } else {
      // ---------- UPDATE ----------
      // Go through the list and replace only the student we are editing.
      const updatedList = students.map((student) =>
        student.id === editId
          ? { ...student, name, email, course: formData.course }
          : student,
      )

      setStudents(updatedList)
    }

    resetForm()
  }

  // function handleEdit(student) {
  //   setEditId(student.id)
  //   setFormData({ name: student.name, email: student.email, course: student.course })
  //   setError('')
  // }



function handleEdit(student) {
  setEditId(student.id)

  setFormData({
    name: student.name,
    email: student.email,
    course: student.course,
  })

  setError('')

  window.history.pushState(
    {},
    '',
    `?id=${student.id}`
  )
}

  // ---------- DELETE ----------
  // Keep every student except the one with this id.
  function handleDelete(id) {
    const confirmed = window.confirm('Are you sure you want to delete this student?')
    if (!confirmed) return

    setStudents(students.filter((student) => student.id !== id))

    if (id === editId) resetForm()
  }

  function resetForm() {
    setFormData(emptyForm)
    setEditId(null)
    setError('')
  }

  //  NEW: Filter

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase())

    const matchesCourse =
      courseFilter === 'All' || student.course === courseFilter

    return matchesSearch && matchesCourse
  })

  // ---------- READ ----------
  // StudentList receives the students and shows them on the page.
  return (
    <div className="app">
      <header className="app-header">
        <h1>Student Manager</h1>
        <p>A beginner React project: Create, Read, Update and Delete students.</p>
      </header>

      <StudentForm
        formData={formData}
        isEditing={editId !== null}
        error={error}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onCancel={resetForm}
      />

      {/* NEW: Search and Course Filter */}


      <div className="filters">
        <input
          type="text"
          placeholder="Search by name or email"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          value={courseFilter}
          onChange={(event) => setCourseFilter(event.target.value)}
        >
          <option value="All">All Courses</option>
          <option value="React">React</option>
          <option value="JavaScript">JavaScript</option>
          <option value="Python">Python</option>
          <option value="Java">Java</option>
        </select>
      </div>

      <StudentList
        students={filteredStudents}
        editId={editId}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  )
}

export default App