
import { useState } from "react";
import "./App.css";

function App() {
  // State variables
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  const [student, setStudent] = useState(null);
  const [error, setError] = useState("");

  // Form submission function
  const handleSubmit = (e) => {
    e.preventDefault();

    // Empty field validation
    if (!name.trim() || !email.trim() || !course) {
      setError("Please fill in all fields!");
      setStudent(null);
      return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address!");
      setStudent(null);
      return;
    }

    // Store student details
    setStudent({
      name: name.trim(),
      email: email.trim(),
      course: course
    });

    setError("");

    // Clear form fields
    setName("");
    setEmail("");
    setCourse("");
  };

  return (
    <div className="container">

      <h1>Student Registration Form</h1>
      <p>Register your details below</p>

      <form onSubmit={handleSubmit}>

        {/* Student Name */}
        <label>Student Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {/* Email Address */}
        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Course Selection */}
        <label>Select Course</label>
        <select
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        >
          <option value="">-- Select Course --</option>
          <option value="MCA">MCA</option>
          <option value="BCA">BCA</option>
          <option value="B.Tech">B.Tech</option>
          <option value="MBA">MBA</option>
          <option value="BBA">BBA</option>
        </select>

        <button type="submit">
          Register Student
        </button>

      </form>

      {/* Display Error */}
      {error && (
        <p className="error">{error}</p>
      )}

      {/* Display Submitted Details */}
      {student && (
        <div className="result">
          <h2>Registration Successful!</h2>

          <p>
            <strong>Name:</strong> {student.name}
          </p>

          <p>
            <strong>Email:</strong> {student.email}
          </p>

          <p>
            <strong>Course:</strong> {student.course}
          </p>
        </div>
      )}

    </div>
  );
}

export default App;
