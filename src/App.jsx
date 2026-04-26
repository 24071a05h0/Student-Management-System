import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Trash2, 
  Edit2, 
  User, 
  GraduationCap, 
  CheckCircle, 
  AlertCircle,
  X
} from 'lucide-react';
import './App.css';

const INITIAL_STUDENTS = [
  { id: 1, name: "Arjun Sharma", email: "arjun@example.com", grade: "A", status: "Active", enrollmentDate: "2024-01-15" },
  { id: 2, name: "Priya Patel", email: "priya@example.com", grade: "B+", status: "Active", enrollmentDate: "2024-02-10" },
  { id: 3, name: "Rahul Verma", email: "rahul@example.com", grade: "A-", status: "Inactive", enrollmentDate: "2023-11-05" },
  { id: 4, name: "Sneha Reddy", email: "sneha@example.com", grade: "A+", status: "Active", enrollmentDate: "2024-03-01" },
];

function App() {
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    grade: "",
    status: "Active"
  });

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    total: students.length,
    active: students.filter(s => s.status === "Active").length,
    inactive: students.filter(s => s.status === "Inactive").length
  };

  const handleOpenModal = (student = null) => {
    if (student) {
      setEditingStudent(student);
      setFormData({
        name: student.name,
        email: student.email,
        grade: student.grade,
        status: student.status
      });
    } else {
      setEditingStudent(null);
      setFormData({ name: "", email: "", grade: "", status: "Active" });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingStudent(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingStudent) {
      setStudents(students.map(s => s.id === editingStudent.id ? { ...s, ...formData } : s));
    } else {
      setStudents([...students, { ...formData, id: Date.now(), enrollmentDate: new Date().toISOString().split('T')[0] }]);
    }
    handleCloseModal();
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudents(students.filter(s => s.id !== id));
    }
  };

  return (
    <div className="container">
      <header className="header">
        <div className="logo">
          <GraduationCap size={32} color="var(--primary)" />
          <h1>EduStream</h1>
        </div>
        <div className="user-profile">
          <span>Admin Panel</span>
          <div className="avatar">AD</div>
        </div>
      </header>

      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue"><User /></div>
          <div className="stat-info">
            <h3>{stats.total}</h3>
            <p>Total Students</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green"><CheckCircle /></div>
          <div className="stat-info">
            <h3>{stats.active}</h3>
            <p>Active</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon orange"><AlertCircle /></div>
          <div className="stat-info">
            <h3>{stats.inactive}</h3>
            <p>Inactive</p>
          </div>
        </div>
      </section>

      <main className="main-content">
        <div className="toolbar">
          <div className="search-box">
            <Search size={18} />
            <input 
              type="text" 
              placeholder="Search students..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="btn-primary" onClick={() => handleOpenModal()}>
            <Plus size={18} />
            Add Student
          </button>
        </div>

        <div className="table-container">
          <table className="student-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Grade</th>
                <th>Status</th>
                <th>Enrollment Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map(student => (
                <tr key={student.id}>
                  <td>
                    <div className="name-cell">
                      <div className="initials">{student.name.charAt(0)}</div>
                      {student.name}
                    </div>
                  </td>
                  <td>{student.email}</td>
                  <td><span className="grade-badge">{student.grade}</span></td>
                  <td>
                    <span className={`status-badge ${student.status.toLowerCase()}`}>
                      {student.status}
                    </span>
                  </td>
                  <td>{student.enrollmentDate}</td>
                  <td>
                    <div className="actions">
                      <button className="action-btn edit" onClick={() => handleOpenModal(student)}>
                        <Edit2 size={16} />
                      </button>
                      <button className="action-btn delete" onClick={() => handleDelete(student.id)}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredStudents.length === 0 && (
            <div className="no-results">
              <p>No students found matches your search.</p>
            </div>
          )}
        </div>
      </main>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>{editingStudent ? "Edit Student" : "Add New Student"}</h2>
              <button className="close-btn" onClick={handleCloseModal}><X /></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="e.g. John Doe"
                />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input 
                  required
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="e.g. john@example.com"
                />
              </div>
              <div className="row">
                <div className="form-group">
                  <label>Grade</label>
                  <input 
                    required
                    type="text" 
                    value={formData.grade}
                    onChange={(e) => setFormData({...formData, grade: e.target.value})}
                    placeholder="e.g. A+"
                  />
                </div>
                <div className="form-group">
                  <label>Status</label>
                  <select 
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value})}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={handleCloseModal}>Cancel</button>
                <button type="submit" className="btn-primary">
                  {editingStudent ? "Update Student" : "Save Student"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
