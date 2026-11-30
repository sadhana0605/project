

function StudentList({ students, editId, onEdit, onDelete , startIndex ,totalStudents}) {
  return (
    <section className="card">
      <h2>Students ({totalStudents})</h2>

      {students.length === 0 ? (
        <p className="empty-message">No students yet. Add your first one above.</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => (
                <tr key={student.id} className={student.id === editId ? 'editing' : ''}>
                  <td data-label="#">{startIndex + index + 1}</td>
                  <td data-label="Name">{student.name}</td>
                  <td data-label="Email">{student.email}</td>
                  <td data-label="Course">
                    <span className={`course-badge ${student.course.toLowerCase()}`}>
                      {student.course}
                    </span>
                  </td>
                  <td>
                    <div className="row-buttons">
                      <button className="btn btn-small" onClick={() => onEdit(student)}>
                        Edit
                      </button>
                      <button
                        className="btn btn-small btn-danger"
                        onClick={() => onDelete(student.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default StudentList