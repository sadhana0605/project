

const courses = ['React', 'JavaScript', 'Python', 'Java']

function StudentForm({
  formData,
  isEditing,
  error,
  onChange,
  onSubmit,
  onCancel,
}) {
  return (
    <form className="student-form" onSubmit={onSubmit}>

      {/* Name */}
      <label>
        Name

        <input
          type="text"
          name="name"
          placeholder="Enter student name"
          value={formData.name}
          onChange={onChange}
          required
        />
      </label>

      {/* Email */}
      <label>
        Email

        <input
          type="email"
          name="email"
          placeholder="Enter email address"
          value={formData.email}
          onChange={onChange}
          required
        />
      </label>

      {/* Course */}
      <label>
        Course

        <select
          name="course"
          value={formData.course}
          onChange={onChange}
        >
          {courses.map((course) => (
            <option key={course} value={course}>
              {course}
            </option>
          ))}
        </select>
      </label>

      {/* Error */}
      {error && (
        <p className="form-error">
          ⚠️ {error}
        </p>
      )}

      {/* Buttons */}
      <div className="form-buttons">

        <button
          type="submit"
          className="btn btn-primary"
        >
          {isEditing ? '✏️ Update Student' : '➕ Add Student'}
        </button>

        {isEditing && (
          <button
            type="button"
            className="btn"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}

      </div>

    </form>
  )
}

export default StudentForm