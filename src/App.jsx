import React, { useState, useEffect } from "react";

function App() {
  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem("students");
    return savedStudents ? JSON.parse(savedStudents) : [];
  });

  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    year: "",
  });

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.course.trim() ||
      !form.year.trim()
    ) {
      alert("Please fill all fields!");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      alert("Please enter a valid email!");
      return;
    }

    if (!/^\d{10}$/.test(form.phone)) {
      alert("Phone number must contain 10 digits!");
      return;
    }

    if (editingId !== null) {
      setStudents(
        students.map((student) =>
          student.id === editingId
            ? { ...form, id: editingId }
            : student
        )
      );

      setEditingId(null);
      alert("Student updated successfully!");
    } else {
      setStudents([
        ...students,
        { ...form, id: Date.now() },
      ]);

      alert("Student registered successfully!");
    }

    setForm({
      name: "",
      email: "",
      phone: "",
      course: "",
      year: "",
    });
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      email: student.email,
      phone: student.phone,
      course: student.course,
      year: student.year || "",
    });

    setEditingId(student.id);
  };

  const handleDelete = (id) => {
    if (
      window.confirm("Are you sure you want to delete this student?")
    ) {
      setStudents(
        students.filter((student) => student.id !== id)
      );

      if (editingId === id) {
        setEditingId(null);

        setForm({
          name: "",
          email: "",
          phone: "",
          course: "",
          year: "",
        });
      }
    }
  };

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header className="header">
        <h1>🎓 Student Management System</h1>
        <p>Register, manage and track student information</p>
      </header>

      <main className="container">
        <section className="form-section">
          <h2>
            {editingId !== null ? "Edit Student" : "Register New Student"}
          </h2>

          <form onSubmit={handleSubmit}>
            <label>Student Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter student name"
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter email"
              required
            />

            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="10 digit phone number"
              maxLength="10"
              required
            />

            <label>Course</label>
            <select
              name="course"
              value={form.course}
              onChange={handleChange}
              required
            >
              <option value="">Select Course</option>
              <option value="B.Tech IT">B.Tech IT</option>
              <option value="B.Tech CSE">B.Tech CSE</option>
              <option value="BCA">BCA</option>
              <option value="B.Sc Computer Science">
                B.Sc Computer Science
              </option>
              <option value="MCA">MCA</option>
            </select>

            <label>Year of Study</label>
            <select
              name="year"
              value={form.year}
              onChange={handleChange}
              required
            >
              <option value="">Select Year</option>
              <option value="1st Year">1st Year</option>
              <option value="2nd Year">2nd Year</option>
              <option value="3rd Year">3rd Year</option>
              <option value="4th Year">4th Year</option>
            </select>

            <button type="submit">
              {editingId !== null ? "Update Student" : "Register Student"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                className="cancel"
                onClick={() => {
                  setEditingId(null);

                  setForm({
                    name: "",
                    email: "",
                    phone: "",
                    course: "",
                    year: "",
                  });
                }}
              >
                Cancel Edit
              </button>
            )}
          </form>
        </section>

        <section className="list-section">
          <h2>Registered Students ({students.length})</h2>

          <input
            className="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="🔍 Search by name or email"
          />

          {filteredStudents.length === 0 ? (
            <p className="empty">
              No students found. Register your first student!
            </p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Course</th>
                    <th>Year</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student.id}>
                      <td>{student.name}</td>
                      <td>{student.email}</td>
                      <td>{student.phone}</td>
                      <td>{student.course}</td>
                      <td>{student.year || "Not set"}</td>
                      <td>
                        <button
                          type="button"
                          className="edit"
                          onClick={() => handleEdit(student)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="delete"
                          onClick={() => handleDelete(student.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      <footer>
        <p>Student Management System | React Project</p>
      </footer>
    </div>
  );
}

export default App;