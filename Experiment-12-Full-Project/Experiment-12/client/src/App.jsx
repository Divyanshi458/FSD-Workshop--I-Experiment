import { useEffect, useState } from "react";

const emptyForm = { name: "", rollNumber: "", email: "", course: "" };

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadStudents() {
    try {
      const response = await fetch("/api/students");
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Could not load students");
      setStudents(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadStudents(); }, []);

  function updateForm(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    const url = editingId ? `/api/students/${editingId}` : "/api/students";
    try {
      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || data.error || "Request failed");
      setMessage(editingId ? "Student updated successfully." : "Student added successfully.");
      setForm(emptyForm);
      setEditingId(null);
      await loadStudents();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function editStudent(student) {
    setForm({
      name: student.name || "",
      rollNumber: student.rollNumber || "",
      email: student.email || "",
      course: student.course || ""
    });
    setEditingId(student._id);
    setMessage("Editing student details.");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteStudent(id) {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    try {
      const response = await fetch(`/api/students/${id}`, { method: "DELETE" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Delete failed");
      setMessage("Student deleted successfully.");
      await loadStudents();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function cancelEdit() {
    setForm(emptyForm);
    setEditingId(null);
    setMessage("");
  }

  return (
    <main className="page">
      <header className="hero">
        <p className="eyebrow">STUDENT PORTAL</p>
        <h1>Student Management System</h1>
        <p>Manage student records in one simple place.</p>
      </header>

      <section className="panel">
        <div className="section-heading">
          <div><p className="eyebrow">STUDENT DETAILS</p><h2>{editingId ? "Update student" : "Add a student"}</h2></div>
          <span className="count">{students.length} students</span>
        </div>
        <form onSubmit={handleSubmit} className="student-form">
          <label>Full name<input name="name" value={form.name} onChange={updateForm} placeholder="Enter full name" required /></label>
          <label>Roll number<input name="rollNumber" value={form.rollNumber} onChange={updateForm} placeholder="e.g. 1024" required /></label>
          <label>Email address<input type="email" name="email" value={form.email} onChange={updateForm} placeholder="student@example.com" required /></label>
          <label>Course<input name="course" value={form.course} onChange={updateForm} placeholder="e.g. B.Tech" required /></label>
          <div className="form-actions">
            <button type="submit">{editingId ? "Save changes" : "Add student"}</button>
            {editingId && <button type="button" className="secondary" onClick={cancelEdit}>Cancel</button>}
          </div>
        </form>
        {message && <p className="message" role="status">{message}</p>}
      </section>

      <section className="panel">
        <div className="section-heading"><div><p className="eyebrow">RECORDS</p><h2>All students</h2></div></div>
        {loading ? <p className="empty">Loading student records...</p> : students.length === 0 ? (
          <p className="empty">No students added yet. Use the form above to add the first student.</p>
        ) : (
          <div className="table-wrap"><table>
            <thead><tr><th>Name</th><th>Roll number</th><th>Email</th><th>Course</th><th>Actions</th></tr></thead>
            <tbody>{students.map(student => (
              <tr key={student._id}>
                <td data-label="Name">{student.name}</td>
                <td data-label="Roll number">{student.rollNumber}</td>
                <td data-label="Email">{student.email}</td>
                <td data-label="Course">{student.course}</td>
                <td data-label="Actions" className="actions">
                  <button className="small secondary" onClick={() => editStudent(student)}>Edit</button>
                  <button className="small danger" onClick={() => deleteStudent(student._id)}>Delete</button>
                </td>
              </tr>
            ))}</tbody>
          </table></div>
        )}
      </section>
      <footer>Experiment 12 · React + Express + MongoDB + Docker</footer>
    </main>
  );
}
