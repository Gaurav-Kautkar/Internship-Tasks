
import { useState, useEffect } from "react";
import axios from "axios";

import Navbar from "./components/Navbar";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

import "./App.css";

const API_URL = "http://localhost:8080/api/students";

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);

  // Fetch students from backend
  const fetchStudents = async () => {
    try {
      const response = await axios.get(API_URL);
      setStudents(response.data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Add or update student
  const handleSaveStudent = async (student) => {
    try {
      if (editingStudent) {
        await axios.put(
          `${API_URL}/${editingStudent.id}`,
          student
        );
        setEditingStudent(null);
      } else {
        await axios.post(API_URL, student);
      }

      fetchStudents();
    } catch (error) {
      console.error("Error saving student:", error);
      alert("Unable to save student");
    }
  };

  // Delete student
  const handleDeleteStudent = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchStudents();
    } catch (error) {
      console.error("Error deleting student:", error);
      alert("Unable to delete student");
    }
  };

  // Select student for editing
  const handleEditStudent = (student) => {
    setEditingStudent(student);
  };

  return (
    <div>
      <Navbar />

      <main className="container">
        <StudentForm
          onAddStudent={handleSaveStudent}
          editingStudent={editingStudent}
        />

        <StudentList
          students={students}
          onDeleteStudent={handleDeleteStudent}
          onEditStudent={handleEditStudent}
        />
      </main>
    </div>
  );
}

export default App;
