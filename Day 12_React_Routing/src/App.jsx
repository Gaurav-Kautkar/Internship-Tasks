
import { Routes, Route, NavLink } from 'react-router-dom'
//import NotFound from './pages/NotFound'

import Home from './pages/Home'
import About from './pages/About'
import Students from './pages/Students'
import StudentDetails from './pages/StudentDetails'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

function App() {
  return (
    <div>
      <nav className="navbar">
        <h2>Student Portal</h2>

        <div className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/students">Students</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/students" element={<Students />} />

        <Route
          path="/students/:id"
          element={<StudentDetails />}
        />

        <Route path="/contact" element={<Contact />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}

export default App
