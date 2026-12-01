


function StudentList({
  students,
  editId,
  onEdit,
  onDelete,
  startIndex,
  totalStudents,
}) {
  return (
    <section className="student-list-section">

      {/* Header */}
      <div className="student-list-header">

        <div>
          <h2>Students</h2>

          <p>
            Total {totalStudents} students registered
          </p>
        </div>

        <div className="student-count">
          {totalStudents}
        </div>

      </div>

      {students.length === 0 ? (
        <div className="empty-message">
          <div className="empty-icon">📭</div>

          <h3>No students yet</h3>

          <p>
            Add your first student above.
          </p>
        </div>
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

                <tr
                  key={student.id}
                  className={
                    student.id === editId
                      ? 'editing'
                      : ''
                  }
                >

                  {/* Serial Number */}
                  <td data-label="#">
                    {startIndex + index + 1}
                  </td>

                  {/* Name */}
                  <td data-label="Name">
                    <div className="student-name">
                      

                      <span>
                        {student.name}
                      </span>
                    </div>
                  </td>

                  {/* Email */}
                  <td data-label="Email">
                    {student.email}
                  </td>

                  {/* Course */}
                  <td data-label="Course">

                    <span
                      className={`course-badge ${student.course
                        .toLowerCase()
                        .replace(' ', '-')}`}
                    >
                      {student.course}
                    </span>

                  </td>

                  {/* Actions */}
                  <td data-label="Actions">

                    <div className="row-buttons">

                      <button
                        className="btn btn-small edit-btn"
                        onClick={() =>
                          onEdit(student)
                        }
                      >
                         Edit
                      </button>

                      <button
                        className="btn btn-small btn-danger"
                        onClick={() =>
                          onDelete(student.id)
                        }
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