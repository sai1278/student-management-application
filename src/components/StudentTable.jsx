import './StudentTable.css';

function StudentTable({ students, onEdit, onDelete }) {
  return (
    <div className="table-container">
      <table className="students-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id} className="table-row">
              <td className="col-name">{student.name}</td>
              <td className="col-email">{student.email}</td>
              <td className="col-age">{student.age}</td>
              <td className="col-actions">
                <button
                  onClick={() => onEdit(student)}
                  className="btn-action btn-edit"
                  title="Edit student"
                >
                  ✏️ Edit
                </button>
                <button
                  onClick={() => onDelete(student)}
                  className="btn-action btn-delete"
                  title="Delete student"
                >
                  🗑️ Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
