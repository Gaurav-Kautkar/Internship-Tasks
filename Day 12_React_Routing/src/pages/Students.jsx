
import { Link } from 'react-router-dom'

function Students() {

  const students = [
    { id: 1, name: 'Gaurav Kautkar', course: 'MCA' },
    { id: 2, name: 'Atharv Kulkarni', course: 'MCA' },
    { id: 3, name: 'Aditya Lokhande', course: 'MCA' }
  ]

  return (
    <div className="page">
      <h1>Students List</h1>

      {students.map((student) => (
        <div className="student-card" key={student.id}>
          <h3>{student.name}</h3>
          <p>Course: {student.course}</p>

          <Link to={`/students/${student.id}`}>
            View Details
          </Link>
        </div>
      ))}
    </div>
  )
}

export default Students
