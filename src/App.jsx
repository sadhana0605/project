
// import { useEffect, useMemo, useState } from 'react'
// import StudentForm from './components/StudentForm.jsx'
// import StudentList from './components/StudentList.jsx'
// import './App.css'
// import 'bootstrap/dist/css/bootstrap.min.css'

// const emptyForm = {
//   name: '',
//   email: '',
//   course: '',
// }

// // Save student data to localStorage
// function saveStudents(students) {
//   const studentData = JSON.stringify(students)

//   localStorage.setItem('students', studentData)
// }

// // Get student data from localStorage



// let initialStudents = []

// const savedStudents = localStorage.getItem('students')

// if (savedStudents) {
  
//     initialStudents = JSON.parse(savedStudents)
 
//     // initialStudents = []
  
// }

  

// function App() {
//   // const [students, setStudents] = useState(getStudents)
//   const [students, setStudents] = useState(initialStudents)
//   const [formData, setFormData] = useState(emptyForm)
//   const [editId, setEditId] = useState(null)
//   const [error, setError] = useState('')

//   const [search, setSearch] = useState('')
//   const [courseFilter, setCourseFilter] = useState('All')
//   const [sortBy, setSortBy] = useState('name-asc')

//   const [currentPage, setCurrentPage] = useState(1)

//   const [email, setEmail] = useState('')
// const [password, setPassword] = useState('')
// const [showPassword, setShowPassword] = useState(false)
// const [isLoggedIn, setIsLoggedIn] = useState(false)

//   const studentsPerPage = 5

//   // Remove query parameter from URL when the page loads
//   useEffect(() => {
//     const url = new URL(window.location.href)

//     if (url.searchParams.has('id')) {
//       url.searchParams.delete('id')

//       window.history.replaceState(
//         {},
//         '',
//         url.pathname + url.search + url.hash,
//       )
//     }
//   }, [])

//   // Save student data to localStorage
  
// useEffect(() => {
//   saveStudents(students)
// }, [students])


// function handleLogin(event) {
//   event.preventDefault()


//   if (!email || !password) {
//     alert('Please enter email and password')
//     return
//   }

//   setIsLoggedIn(true)

//   const fixedEmail = 'garudsadhana06@gmail.com'
//   const fixedPassword = 'sadhana06'

//   if (email === fixedEmail && password === fixedPassword) {
//     setIsLoggedIn(true)
//   } else {
//     alert('Invalid email or password')
//   }

// }

//   function handleChange(event) {
//     const { name, value } = event.target

//     setFormData({
//       ...formData,
//       [name]: value,
//     })
//   }

//   function handleSubmit(event) {
//     event.preventDefault()

//     const name = formData.name.trim()
//     const email = formData.email.trim()

//     if (name === '' || email === '') {
//       setError('Please enter both a name and an email.')
//       return
//     }

//     // Duplicate email validation
//     const duplicateEmail = students.some(
//       (student) =>
//         student.email.toLowerCase() === email.toLowerCase() &&
//         student.id !== editId,
//     )

//     if (duplicateEmail) {
//       setError('Email is already in use!')
//       return
//     }

//     if (editId === null) {
//       const newStudent = {
//         id: crypto.randomUUID(),
//         name,
//         email,
//         course: formData.course,
//       }

//       setStudents([...students, newStudent])
//     } else {
//       const updatedList = students.map((student) =>
//         student.id === editId
//           ? {
//               ...student,
//               name,
//               email,
//               course: formData.course,
//             }
//           : student,
//       )

//       setStudents(updatedList)
//     }

//     resetForm()
//     setCurrentPage(1)
//   }

//   function handleEdit(student) {
//     setEditId(student.id)

//     setFormData({
//       name: student.name,
//       email: student.email,
//       course: student.course,
//     })

//     setError('')

//     window.history.pushState(
//       {},
//       '',
//       `?id=${student.id}`,
//     )
//   }

//   function handleDelete(id) {
//     const confirmed = window.confirm(
//       'Are you sure you want to delete this student?',
//     )

//     if (!confirmed) return

//     setStudents(
//       students.filter((student) => student.id !== id),
//     )

//     if (id === editId) {
//       resetForm()
//     }
//   }

//   function handleClearAll() {
//     const confirmed = window.confirm(
//       'Are you sure you want to delete all students?',
//     )

//     if (!confirmed) return

//     setStudents([])
//     resetForm()
//     setCurrentPage(1)
//   }

//   function resetForm() {
//     setFormData(emptyForm)
//     setEditId(null)
//     setError('')
//   }

//   // Search + Filter
//   const filteredStudents = useMemo(() => {
//     const result = students.filter((student) => {
//       const searchText = search.toLowerCase()

//       const matchesSearch =
//         student.name.toLowerCase().includes(searchText) ||
//         student.email.toLowerCase().includes(searchText)

//       const matchesCourse =
//         courseFilter === 'All' ||
//         student.course === courseFilter

//       return matchesSearch && matchesCourse
//     })

//     // Sorting
//     result.sort((a, b) => {
//       if (sortBy === 'name-asc') {
//         return a.name.localeCompare(b.name)
//       }

//       if (sortBy === 'name-desc') {
//         return b.name.localeCompare(a.name)
//       }

//       if (sortBy === 'course-asc') {
//         return a.course.localeCompare(b.course)
//       }

//       return 0
//     })

//     return result
//   }, [students, search, courseFilter, sortBy])

//   // Pagination
//   const totalPages = Math.ceil(
//     filteredStudents.length / studentsPerPage,
//   )

//   const startIndex =
//     (currentPage - 1) * studentsPerPage

//   const paginatedStudents = filteredStudents.slice(
//     startIndex,
//     startIndex + studentsPerPage,
//   )

//   // Course counts
//   const reactCount = students.filter(
//     (student) => student.course === 'React',
//   ).length

//   const javascriptCount = students.filter(
//     (student) => student.course === 'JavaScript',
//   ).length

//   const pythonCount = students.filter(
//     (student) => student.course === 'Python',
//   ).length

//   const javaCount = students.filter(
//     (student) => student.course === 'Java',
//   ).length



// if (!isLoggedIn) {
//   return (
//     <div className="container d-flex justify-content-center align-items-center min-vh-100">
//       <div className="card shadow p-4" style={{ width: '400px' }}>

//         <h2 className="text-center mb-4">Student Manager Login</h2>

//         <form onSubmit={handleLogin}>

//           <div className="mb-3">
//             <label className="form-label">Email Address</label>
//             <input
//               type="email"
//               className="form-control"
//               placeholder="Enter Email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//             />
//           </div>

//           <div className="mb-3">
//             <label className="form-label">Password</label>
//             <input
//               type={showPassword ? 'text' : 'password'}
//               className="form-control"
//               placeholder="Enter Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//             />
//           </div>

//           <div className="form-check mb-3">
//             <input
//               type="checkbox"
//               className="form-check-input"
//               checked={showPassword}
//               onChange={() => setShowPassword(!showPassword)}
//             />
//             <label className="form-check-label">
//               Show Password
//             </label>
//           </div>

//           <button type="submit" className="btn btn-primary w-100">
//             Login
//           </button>

//         </form>
//       </div>
//     </div>
//   )
// }




//   return (

    
//     <div className="dashboard-layout">

//       {/* Sidebar */}
//       <aside className="sidebar">

//         <div className="sidebar-logo">
//           <div className="logo-icon">🎓</div>

//           <h2>
//             Student
//             <br />
//             Manager
//           </h2>
//         </div>

//         <nav className="sidebar-nav">

//           <button className="sidebar-item active">
//             <span>⌂</span>
//             Dashboard
//           </button>

//           <button className="sidebar-item">
//             <span>👥</span>
//             Students
//           </button>

//           <button className="sidebar-item">
//             <span>⚙️</span>
//             Settings
//           </button>

//           <button className="sidebar-item">
//             <span>ⓘ</span>
//             About
//           </button>

//         </nav>

//         <div className="sidebar-bottom">
//           <div className="sidebar-books">
//             📚
//           </div>

//           <p>
//             Learn • Manage • Grow
//           </p>
//         </div>

//       </aside>

//       {/* Main Content */}
//       <main className="main-content">

//         {/* Dashboard Header */}
//         <header className="dashboard-header">

//           <div className="header-title">

//             <div className="dashboard-title-icon">
//               📊
//             </div>

//             <div>
//               <h1>
//                 Student Management Dashboard
//               </h1>

//               <p>
//                 Manage your students easily and efficiently
//               </p>
//             </div>

//           </div>

//           <div className="header-actions">

//   <div className="profile">
   

    
//   </div>

//   <button
//     className="btn btn-danger btn-sm ms-3"
//     onClick={() => setIsLoggedIn(false)}
//   >
//     Logout
//   </button>

// </div>

//         </header>

//         {/* Statistics */}
//         <section className="stats-grid">

//           <div className="stat-card blue">
//             <div className="stat-icon">
//               👥
//             </div>

//             <div>
//               <h3>Total Students</h3>
//               <strong>{students.length}</strong>
//             </div>
//           </div>

//           <div className="stat-card purple">
//             <div className="stat-icon">
//               ⚛️
//             </div>

//             <div>
//               <h3>React Students</h3>
//               <strong>{reactCount}</strong>
//             </div>
//           </div>

//           <div className="stat-card green">
//             <div className="stat-icon">
//               JS
//             </div>

//             <div>
//               <h3>JavaScript Students</h3>
//               <strong>{javascriptCount}</strong>
//             </div>
//           </div>

//           <div className="stat-card orange">
//             <div className="stat-icon">
//               🐍
//             </div>

//             <div>
//               <h3>Python Students</h3>
//               <strong>{pythonCount}</strong>
//             </div>
//           </div>

//           <div className="stat-card red">
//             <div className="stat-icon">
//               J
//             </div>

//             <div>
//               <h3>Java Students</h3>
//               <strong>{javaCount}</strong>
//             </div>
//           </div>

//         </section>

//         {/* Form */}
//         <section className="form-card">

//           <div className="section-title">
//             <h2>
//               {editId
//                 ? ' Edit Student'
//                 : 'Add Student'}
//             </h2>
//           </div>

//           <StudentForm
//             formData={formData}
//             isEditing={editId !== null}
//             error={error}
//             onChange={handleChange}
//             onSubmit={handleSubmit}
//             onCancel={resetForm}
//           />

//         </section>

//         {/* Filters */}
//         <section className="toolbar">

//           <div className="search-box">

//             <span>🔍</span>

//             <input
//               type="text"
//               placeholder="Search by name or email..."
//               value={search}
//               onChange={(event) => {
//                 setSearch(event.target.value)
//                 setCurrentPage(1)
//               }}
//             />

//           </div>

//           <select
//             value={courseFilter}
//             onChange={(event) => {
//               setCourseFilter(event.target.value)
//               setCurrentPage(1)
//             }}
//           >
//             <option value="All">
//               All Courses
//             </option>

//             <option value="React">
//               React
//             </option>

//             <option value="JavaScript">
//               JavaScript
//             </option>

//             <option value="Python">
//               Python
//             </option>

//             <option value="Java">
//               Java
//             </option>
//           </select>

//           <select
//             value={sortBy}
//             onChange={(event) =>
//               setSortBy(event.target.value)
//             }
//           >
//             <option value="name-asc">
//               Sort: Name A → Z
//             </option>

//             <option value="name-desc">
//               Sort: Name Z → A
//             </option>

//             <option value="course-asc">
//               Sort: Course
//             </option>
//           </select>

//           <button
//             className="clear-button"
//             onClick={handleClearAll}
//           >
//             🗑️ Clear All
//           </button>

//         </section>

//         {/* Student List */}
//         <section className="list-card">

//           {paginatedStudents.length > 0 ? (
//             <StudentList
//               students={paginatedStudents}
//               editId={editId}
//               onEdit={handleEdit}
//               onDelete={handleDelete}
//               startIndex={startIndex}
//               totalStudents={students.length}
//             />
//           ) : (
//             <div className="empty-state">

//               <div>📭</div>

//               <h3>
//                 No students found
//               </h3>

//               <p>
//                 Try changing your search or filter.
//               </p>

//             </div>
//           )}

//         </section>

//         {/* Pagination */}
//         {totalPages > 0 && (
//           <div className="pagination">

//             <span>
//               Showing {startIndex + 1} –{' '}
//               {Math.min(
//                 startIndex + studentsPerPage,
//                 filteredStudents.length,
//               )}{' '}
//               of {filteredStudents.length} students
//             </span>

//             <div className="pagination-buttons">

//               <button
//                 disabled={currentPage === 1}
//                 onClick={() =>
//                   setCurrentPage(currentPage - 1)
//                 }
//               >
//                 ← Previous
//               </button>

//               {Array.from(
//                 { length: totalPages },
//                 (_, index) => index + 1,
//               ).map((page) => (
//                 <button
//                   key={page}
//                   className={
//                     currentPage === page
//                       ? 'active-page'
//                       : ''
//                   }
//                   onClick={() =>
//                     setCurrentPage(page)
//                   }
//                 >
//                   {page}
//                 </button>
//               ))}

//               <button
//                 disabled={currentPage === totalPages}
//                 onClick={() =>
//                   setCurrentPage(currentPage + 1)
//                 }
//               >
//                 Next →
//               </button>

//             </div>

//           </div>
//         )}

//       </main>

//     </div>
//   )
// }

// export default App






import { useEffect, useMemo, useState } from 'react'
import StudentForm from './components/StudentForm.jsx'
import StudentList from './components/StudentList.jsx'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'

const emptyForm = {
  name: '',
  email: '',
  course: '',
}

// Save student data to localStorage
function saveStudents(students) {
  const studentData = JSON.stringify(students)

  localStorage.setItem('students', studentData)
}

// Get student data from localStorage
let initialStudents = []

const savedStudents = localStorage.getItem('students')

if (savedStudents) {
  try {
    initialStudents = JSON.parse(savedStudents)
  } catch {
    initialStudents = []
  }
}

function App() {
  const [students, setStudents] = useState(initialStudents)
  const [formData, setFormData] = useState(emptyForm)
  const [editId, setEditId] = useState(null)
  const [error, setError] = useState('')

  const [search, setSearch] = useState('')
  const [courseFilter, setCourseFilter] = useState('All')
  const [sortBy, setSortBy] = useState('name-asc')

  const [currentPage, setCurrentPage] = useState(1)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const studentsPerPage = 5

  // Remove query parameter from URL when the page loads
  useEffect(() => {
    const url = new URL(window.location.href)

    if (url.searchParams.has('id')) {
      url.searchParams.delete('id')

      window.history.replaceState(
        {},
        '',
        url.pathname + url.search + url.hash,
      )
    }
  }, [])

  // Save student data to localStorage
  useEffect(() => {
    saveStudents(students)
  }, [students])

  // Login
  function handleLogin(event) {
    event.preventDefault()

    const fixedEmail = 'garudsadhana06@gmail.com'
    const fixedPassword = 'sadhana06'

    if (email === fixedEmail && password === fixedPassword) {
      setIsLoggedIn(true)
    } else {
      setIsLoggedIn(false)
      alert('Invalid email or password')
    }
  }

  function handleChange(event) {
    const { name, value } = event.target

    setFormData({
      ...formData,
      [name]: value,
    })
  }

  function handleSubmit(event) {
    event.preventDefault()

    const name = formData.name.trim()
    const email = formData.email.trim()

    if (name === '' || email === '') {
      setError('Please enter both a name and an email.')
      return
    }

    // Duplicate email validation
    const duplicateEmail = students.some(
      (student) =>
        student.email.toLowerCase() === email.toLowerCase() &&
        student.id !== editId,
    )

    if (duplicateEmail) {
      setError('Email is already in use!')
      return
    }

    if (editId === null) {
      const newStudent = {
        id: crypto.randomUUID(),
        name,
        email,
        course: formData.course,
      }

      setStudents([...students, newStudent])
    } else {
      const updatedList = students.map((student) =>
        student.id === editId
          ? {
              ...student,
              name,
              email,
              course: formData.course,
            }
          : student,
      )

      setStudents(updatedList)
    }

    resetForm()
    setCurrentPage(1)
  }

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
      `?id=${student.id}`,
    )
  }

  function handleDelete(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this student?',
    )

    if (!confirmed) return

    setStudents(
      students.filter((student) => student.id !== id),
    )

    if (id === editId) {
      resetForm()
    }
  }

  function handleClearAll() {
    const confirmed = window.confirm(
      'Are you sure you want to delete all students?',
    )

    if (!confirmed) return

    setStudents([])
    resetForm()
    setCurrentPage(1)
  }

  function resetForm() {
    setFormData(emptyForm)
    setEditId(null)
    setError('')
  }

  // Search + Filter
  const filteredStudents = useMemo(() => {
    const result = students.filter((student) => {
      const searchText = search.toLowerCase()

      const matchesSearch =
        student.name.toLowerCase().includes(searchText) ||
        student.email.toLowerCase().includes(searchText)

      const matchesCourse =
        courseFilter === 'All' ||
        student.course === courseFilter

      return matchesSearch && matchesCourse
    })

    // Sorting
    result.sort((a, b) => {
      if (sortBy === 'name-asc') {
        return a.name.localeCompare(b.name)
      }

      if (sortBy === 'name-desc') {
        return b.name.localeCompare(a.name)
      }

      if (sortBy === 'course-asc') {
        return a.course.localeCompare(b.course)
      }

      return 0
    })

    return result
  }, [students, search, courseFilter, sortBy])

  // Pagination
  const totalPages = Math.ceil(
    filteredStudents.length / studentsPerPage,
  )

  const startIndex =
    (currentPage - 1) * studentsPerPage

  const paginatedStudents = filteredStudents.slice(
    startIndex,
    startIndex + studentsPerPage,
  )

  // Course counts
  const reactCount = students.filter(
    (student) => student.course === 'React',
  ).length

  const javascriptCount = students.filter(
    (student) => student.course === 'JavaScript',
  ).length

  const pythonCount = students.filter(
    (student) => student.course === 'Python',
  ).length

  const javaCount = students.filter(
    (student) => student.course === 'Java',
  ).length

  // Login Page
  if (!isLoggedIn) {
    return (
      <div className="container d-flex justify-content-center align-items-center min-vh-100">
        <div
          className="card shadow p-4"
          style={{ width: '400px' }}
        >
          <h2 className="text-center mb-4">
            Student Manager Login
          </h2>

          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label className="form-label">
                Email Address
              </label>

              <input
                type="email"
                className="form-control"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Password
              </label>

              <input
                type={
                  showPassword ? 'text' : 'password'
                }
                className="form-control"
                placeholder="Enter Password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
              />
            </div>

            <div className="form-check mb-3">
              <input
                type="checkbox"
                className="form-check-input"
                checked={showPassword}
                onChange={() =>
                  setShowPassword(!showPassword)
                }
              />

              <label className="form-check-label">
                Show Password
              </label>
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    )
  }

  // Dashboard
  return (
    <div className="dashboard-layout">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="sidebar-logo">
          <div className="logo-icon">🎓</div>

          <h2>
            Student
            <br />
            Manager
          </h2>
        </div>

        <nav className="sidebar-nav">

          <button className="sidebar-item active">
            <span>⌂</span>
            Dashboard
          </button>

          <button className="sidebar-item">
            <span>👥</span>
            Students
          </button>

          <button className="sidebar-item">
            <span>⚙️</span>
            Settings
          </button>

          <button className="sidebar-item">
            <span>ⓘ</span>
            About
          </button>

        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-books">
            📚
          </div>

          <p>
            Learn • Manage • Grow
          </p>
        </div>

      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Dashboard Header */}
        <header className="dashboard-header">

          <div className="header-title">

            <div className="dashboard-title-icon">
              📊
            </div>

            <div>
              <h1>
                Student Management Dashboard
              </h1>

              <p>
                Manage your students easily and efficiently
              </p>
            </div>

          </div>

          <div className="header-actions">

            <div className="profile">
            </div>

            <button
              className="btn btn-danger btn-sm ms-3"
              onClick={() => {
                setIsLoggedIn(false)
                setEmail('')
                setPassword('')
              }}
            >
              Logout
            </button>

          </div>

        </header>

        {/* Statistics */}
        <section className="stats-grid">

          <div className="stat-card blue">

            <div className="stat-icon">
              👥
            </div>

            <div>
              <h3>Total Students</h3>
              <strong>{students.length}</strong>
            </div>

          </div>

          <div className="stat-card purple">

            <div className="stat-icon">
              ⚛️
            </div>

            <div>
              <h3>React Students</h3>
              <strong>{reactCount}</strong>
            </div>

          </div>

          <div className="stat-card green">

            <div className="stat-icon">
              JS
            </div>

            <div>
              <h3>JavaScript Students</h3>
              <strong>{javascriptCount}</strong>
            </div>

          </div>

          <div className="stat-card orange">

            <div className="stat-icon">
              🐍
            </div>

            <div>
              <h3>Python Students</h3>
              <strong>{pythonCount}</strong>
            </div>

          </div>

          <div className="stat-card red">

            <div className="stat-icon">
              J
            </div>

            <div>
              <h3>Java Students</h3>
              <strong>{javaCount}</strong>
            </div>

          </div>

        </section>

        {/* Form */}
        <section className="form-card">

          <div className="section-title">
            <h2>
              {editId
                ? ' Edit Student'
                : 'Add Student'}
            </h2>
          </div>

          <StudentForm
            formData={formData}
            isEditing={editId !== null}
            error={error}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onCancel={resetForm}
          />

        </section>

        {/* Filters */}
        <section className="toolbar">

          <div className="search-box">

            <span>🔍</span>

            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(event) => {
                setSearch(event.target.value)
                setCurrentPage(1)
              }}
            />

          </div>

          <select
            value={courseFilter}
            onChange={(event) => {
              setCourseFilter(event.target.value)
              setCurrentPage(1)
            }}
          >
            <option value="All">
              All Courses
            </option>

            <option value="React">
              React
            </option>

            <option value="JavaScript">
              JavaScript
            </option>

            <option value="Python">
              Python
            </option>

            <option value="Java">
              Java
            </option>
          </select>

          <select
            value={sortBy}
            onChange={(event) =>
              setSortBy(event.target.value)
            }
          >
            <option value="name-asc">
              Sort: Name A → Z
            </option>

            <option value="name-desc">
              Sort: Name Z → A
            </option>

            <option value="course-asc">
              Sort: Course
            </option>
          </select>

          <button
            className="clear-button"
            onClick={handleClearAll}
          >
            🗑️ Clear All
          </button>

        </section>

        {/* Student List */}
        <section className="list-card">

          {paginatedStudents.length > 0 ? (
            <StudentList
              students={paginatedStudents}
              editId={editId}
              onEdit={handleEdit}
              onDelete={handleDelete}
              startIndex={startIndex}
              totalStudents={students.length}
            />
          ) : (
            <div className="empty-state">

              <div>📭</div>

              <h3>
                No students found
              </h3>

              <p>
                Try changing your search or filter.
              </p>

            </div>
          )}

        </section>

        {/* Pagination */}
        {totalPages > 0 && (
          <div className="pagination">

            <span>
              Showing {startIndex + 1} –{' '}
              {Math.min(
                startIndex + studentsPerPage,
                filteredStudents.length,
              )}{' '}
              of {filteredStudents.length} students
            </span>

            <div className="pagination-buttons">

              <button
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage(currentPage - 1)
                }
              >
                ← Previous
              </button>

              {Array.from(
                { length: totalPages },
                (_, index) => index + 1,
              ).map((page) => (
                <button
                  key={page}
                  className={
                    currentPage === page
                      ? 'active-page'
                      : ''
                  }
                  onClick={() =>
                    setCurrentPage(page)
                  }
                >
                  {page}
                </button>
              ))}

              <button
                disabled={currentPage === totalPages}
                onClick={() =>
                  setCurrentPage(currentPage + 1)
                }
              >
                Next →
              </button>

            </div>

          </div>
        )}

      </main>

    </div>
  )
}

export default App