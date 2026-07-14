import { useState } from 'react'

function Leaves({ employees, leaves, addLeave, updateLeaveStatus }) {
  const [selectedEmp, setSelectedEmp] = useState('')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')
  const [reason, setReason] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    if (!selectedEmp || !fromDate || !toDate) {
      alert('Please fill Employee, From Date and To Date')
      return
    }

    const emp = employees.find((emp) => emp.id === Number(selectedEmp))

    const newLeave = {
      id: Date.now(),
      employeeId: emp.id,
      employeeName: emp.name,
      fromDate,
      toDate,
      reason,
      status: 'Pending',
    }

    addLeave(newLeave)

    // clear form
    setSelectedEmp('')
    setFromDate('')
    setToDate('')
    setReason('')
  }

  return (
    <div>
      <h1>Leave Requests</h1>

      <div className="form-box">
        <h3>Apply for Leave</h3>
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

            <input
              type="date"
              placeholder="From Date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />

            <input
              type="date"
              placeholder="To Date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />
          </div>

          <div className="form-row">
            <input
              type="text"
              placeholder="Reason for leave"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </div>

          <button type="submit" className="submit-btn">
            Submit Leave Request
          </button>
        </form>
      </div>

      <table>
        <thead>
          <tr>
            <th>Employee</th>
            <th>From</th>
            <th>To</th>
            <th>Reason</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {leaves.map((lv) => (
            <tr key={lv.id}>
              <td>{lv.employeeName}</td>
              <td>{lv.fromDate}</td>
              <td>{lv.toDate}</td>
              <td>{lv.reason}</td>
              <td>
                <span className={`status-pill status-${lv.status.toLowerCase()}`}>
                  {lv.status}
                </span>
              </td>
              <td>
                {lv.status === 'Pending' ? (
                  <>
                    <button
                      className="approve-btn"
                      onClick={() => updateLeaveStatus(lv.id, 'Approved')}
                    >
                      Approve
                    </button>
                    <button
                      className="reject-btn"
                      onClick={() => updateLeaveStatus(lv.id, 'Rejected')}
                    >
                      Reject
                    </button>
                  </>
                ) : (
                  <span>-</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {leaves.length === 0 && <p style={{ marginTop: '15px' }}>No leave requests yet.</p>}
    </div>
  )
}

export default Leaves
