import './DeleteConfirmation.css';

function DeleteConfirmation({ student, onConfirm, onCancel }) {
  return (
    <div className="confirmation-overlay">
      <div className="confirmation-container">
        <div className="confirmation-icon">⚠️</div>
        <h2>Delete Student</h2>
        <p>
          Are you sure you want to delete <strong>{student.name}</strong>?
        </p>
        <p className="confirmation-notice">This action cannot be undone.</p>

        <div className="confirmation-actions">
          <button onClick={onCancel} className="btn btn-cancel">
            Cancel
          </button>
          <button onClick={onConfirm} className="btn btn-danger">
            Yes, Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteConfirmation;
