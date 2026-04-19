import React from 'react'
import StudentRow from './StudentRow'

function StudentTable({ students, updateScore }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Score</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {students.map((s, i) => (
          <StudentRow key={i} student={s} index={i} updateScore={updateScore} />
        ))}
      </tbody>
    </table>
  )
}

export default StudentTable