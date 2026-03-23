import { useState, useEffect } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import Home from './pages/Home/Home';
import Dashboard from './pages/Dashboard';
import StudentTable from './components/StudentTable';
import StudentForm from './components/StudentForm';
import DeleteConfirmation from './components/DeleteConfirmation';
import { exportToExcel } from './utils/excelExport';

function App() {
  const [students, setStudents] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState('home');

  // Simulated initial data
  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => {
      setStudents([
        { id: 1, name: 'John Doe', email: 'john@example.com', age: 20 },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 22 },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com', age: 21 },
      ]);
      setIsLoading(false);
    }, 1000);
  }, []);

  const handleAddStudent = (formData) => {
    const newStudent = {
      id: Date.now(),
      ...formData,
    };
    setStudents([...students, newStudent]);
    setIsFormOpen(false);
  };

  const handleUpdateStudent = (formData) => {
    setStudents(
      students.map((student) =>
        student.id === editingStudent.id ? { ...student, ...formData } : student
      )
    );
    setEditingStudent(null);
    setIsFormOpen(false);
  };

  const handleDeleteStudent = (id) => {
    setStudents(students.filter((student) => student.id !== id));
    setDeleteConfirm(null);
  };

  const handleEditClick = (student) => {
    setEditingStudent(student);
    setIsFormOpen(true);
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setEditingStudent(null);
  };

  const handleExportExcel = () => {
    const dataToExport = searchTerm
      ? filteredStudents
      : students;
    exportToExcel(dataToExport);
  };

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <main className="app-main-content">
        {currentPage === 'home' && (
          <Home />
        )}

        {currentPage === 'dashboard' && (
          <Dashboard students={students} />
        )}

        {currentPage === 'students' && (
          <>
            <header className="app-header">
              <h1>Students Management</h1>
              <p>Manage and organize student records</p>
            </header>

            <div className="controls-section">
              <div className="search-section">
                <input
                  type="text"
                  placeholder="Search by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
              </div>

              <div className="action-buttons">
                <button
                  onClick={() => setIsFormOpen(true)}
                  className="btn btn-primary"
                  disabled={isLoading}
                >
                  + Add Student
                </button>
                <button
                  onClick={handleExportExcel}
                  className="btn btn-secondary"
                  disabled={isLoading || filteredStudents.length === 0}
                >
                  📥 Export to Excel
                </button>
              </div>
            </div>

            {isLoading && (
              <div className="loading-container">
                <div className="spinner"></div>
                <p>Loading students...</p>
              </div>
            )}

            {!isLoading && (
              <>
                <StudentTable
                  students={filteredStudents}
                  onEdit={handleEditClick}
                  onDelete={(student) => setDeleteConfirm(student)}
                />

                {filteredStudents.length === 0 && !isLoading && searchTerm && (
                  <div className="no-results">
                    <p>No students found matching "{searchTerm}"</p>
                  </div>
                )}

                {filteredStudents.length === 0 && !isLoading && !searchTerm && (
                  <div className="no-results">
                    <p>No students yet. Click "Add Student" to create one.</p>
                  </div>
                )}
              </>
            )}
          </>
        )}
      </main>

      {isFormOpen && (
        <StudentForm
          student={editingStudent}
          onSubmit={editingStudent ? handleUpdateStudent : handleAddStudent}
          onClose={handleFormClose}
        />
      )}

      {deleteConfirm && (
        <DeleteConfirmation
          student={deleteConfirm}
          onConfirm={() => handleDeleteStudent(deleteConfirm.id)}
          onCancel={() => setDeleteConfirm(null)}
        />
      )}
    </div>
  );
}

export default App;
