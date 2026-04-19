import React, { useState } from 'react'
import Header from './components/Header'
import StudentTable from './components/StudentTable'
import AddStudentForm from './components/AddStudentForm'

function App() {
  const [students, setStudents] = useState([
    { name: "Punit", score: 75 },
    { name: "Rahul", score: 35 }
  ])

  const updateScore = (index, newScore) => {
    const updated = [...students]
    updated[index].score = newScore
    setStudents(updated)
  }

  const addStudent = (name, score) => {
    setStudents([...students, { name, score }])
  }

  return (
    <div className="container">
      <Header />
      <AddStudentForm addStudent={addStudent} />
      <StudentTable students={students} updateScore={updateScore} />
    </div>
  )
}

export default App