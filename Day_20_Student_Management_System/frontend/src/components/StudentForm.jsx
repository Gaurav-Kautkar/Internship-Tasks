
import { useState, useEffect } from "react";

function StudentForm({ onAddStudent, editingStudent }) {

  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: "",
    age: ""
  });

  useEffect(() => {
    if (editingStudent) {
      setStudent({
        name: editingStudent.name,
        email: editingStudent.email,
        course: editingStudent.course,
        age: editingStudent.age
      });
    } else {
      setStudent({
        name: "",
        email: "",
        course: "",
        age: ""
      });
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onAddStudent({
      ...student,
      age: Number(student.age)
    });

    setStudent({
      name: "",
      email: "",
      course: "",
      age: ""
    });
  };

  return (
    <div className="form-container">
      <h2>
        {editingStudent ? "Update Student" : "Add New Student"}
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={student.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={student.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="course"
          placeholder="Course"
          value={student.course}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={student.age}
          onChange={handleChange}
          required
          min="1"
        />

        <button type="submit">
          {editingStudent ? "Update Student" : "Add Student"}
        </button>
      </form>
    </div>
  );
}

export default StudentForm;
