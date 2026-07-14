import { useState } from 'react'

function Attendance({ employees, attendance, markAttendance }) {
  const [selectedEmp, setSelectedEmp] = useState('')
  const [status, setStatus] = useState('Present')
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))

  function handleSubmit(e) {
    e.preventDefault()

    if (!selectedEmp) {
      alert('Please select an employee')
      return
    }

    const emp = employees.find((emp) => emp.id === Number(selectedEmp))

    const record = {
      id: Date.now(),
      employeeId: emp.id,
      employeeName: emp.name,
      date,
      status,
    }

    markAttendance(record)
  }

  return (
    <div>
      <h1>Attendance</h1>

      <div className="form-box">
        <h3>Mark Attendance</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <select value={selectedEmp} onChange={(e) => setSelectedEmp(e.target.value)}>
              <option value="">-- Select Employee --</option>
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.name} ({emp.empId})
                </option>
              ))}
            </select>

            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />

            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
              <option value="Leave">Leave</option>
            </select>
          </div>

          <button type="submit" className="submit-btn">
            Mark Attendance
          </button>
        </form>
      </div>

      <table>
        <thead>
          <tr>
            <th>Employee</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {attendance
            .slice()
            .reverse() // show latest record first
            .map((rec) => (
              <tr key={rec.id}>
                <td>{rec.employeeName}</td>
                <td>{rec.date}</td>
                <td>
                  <span className={`status-pill status-${rec.status.toLowerCase()}`}>
                    {rec.status}
                  </span>
                </td>
              </tr>
            ))}
        </tbody>
      </table>

      {attendance.length === 0 && <p style={{ marginTop: '15px' }}>No attendance records yet.</p>}
    </div>
  )
}

export default Attendance
