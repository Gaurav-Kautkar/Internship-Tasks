
import { useParams, Link } from 'react-router-dom'

function StudentDetails() {

  const { id } = useParams()

  const students = [
    { id: 1, name: 'Gaurav Kautkar', course: 'MCA' },
    { id: 2, name: 'Atharv Kulkarni', course: 'MCA' },
    { id: 3, name: 'Aditya Lokhande', course: 'MCA' }
  ]

  const student = students.find(
    (s) => s.id === Number(id)
  )

  if (!student) {
    return (
      <div className="page">
        <h1>Student Not Found</h1>
        <Link to="/students">Back to Students</Link>
      </div>
    )
  }

  return (
    <div className="page">
      <h1>Student Details</h1>
      <h2>{student.name}</h2>
      <p>Student ID: {student.id}</p>
      <p>Course: {student.course}</p>

      <Link to="/students">Back to Students</Link>
    </div>
  )
}

export default StudentDetails
