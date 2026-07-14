import { useState } from 'react'

const departments = [
  'AR Calling',
  'Medical Coding',
  'Billing',
  'Payment Posting',
  'Denial Management',
  'Credentialing',
  'Quality Analysis',
]

function Employees({ employees, addEmployee, deleteEmployee }) {
  const [name, setName] = useState('')
  const [empId, setEmpId] = useState('')
  const [department, setDepartment] = useState(departments[0])
  const [designation, setDesignation] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [joiningDate, setJoiningDate] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    if (!name || !empId) {
      alert('Please fill at least Name and Employee ID')
      return
    }

    const newEmp = {
      id: Date.now(), 
      empId,
      name,
      department,
      designation,
      email,
      phone,
      joiningDate,
      status: 'Active',
    }

    addEmployee(newEmp)

    setName('')
    setEmpId('')
    setDesignation('')
    setEmail('')
    setPhone('')
    setJoiningDate('')
  }

  return (
    <div>
      <h1>Employees</h1>

      <div className="form-box">
        <h3>Add New Employee</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <input
              type="text"
              placeholder="Employee ID"
              value={empId}
              onChange={(e) => setEmpId(e.target.value)}
            />
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-row">
            <select value={department} onChange={(e) => setDepartment(e.target.value)}>
              {departments.map((dep) => (
                <option key={dep} value={dep}>
                  {dep}
                </option>
              ))}
            </select>

            <input
              type="text"
              placeholder="Designation (e.g. AR Caller)"
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
            />
          </div>

          <div className="form-row">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="text"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <input
              type="date"
              value={joiningDate}
              onChange={(e) => setJoiningDate(e.target.value)}
            />
          </div>

          <button type="submit" className="submit-btn">
            Add Employee
          </button>
        </form>
      </div>

      <table>
        <thead>
          <tr>
            <th>Emp ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Designation</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Joining Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.empId}</td>
              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>{emp.designation}</td>
              <td>{emp.email}</td>
              <td>{emp.phone}</td>
              <td>{emp.joiningDate}</td>
              <td>
                <span className="status-pill status-active">{emp.status}</span>
              </td>
              <td>
                <button className="delete-btn" onClick={() => deleteEmployee(emp.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {employees.length === 0 && <p style={{ marginTop: '15px' }}>No employees found.</p>}
    </div>
  )
}

export default Employees
