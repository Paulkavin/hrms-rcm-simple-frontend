
function Dashboard({ employees, attendance, leaves }) {
  const totalEmployees = employees.length

  const activeEmployees = employees.filter((emp) => emp.status === 'Active').length

  const today = new Date().toISOString().slice(0, 10) // gives 'YYYY-MM-DD'
  const presentToday = attendance.filter(
    (rec) => rec.date === today && rec.status === 'Present'
  ).length

  const pendingLeaves = leaves.filter((lv) => lv.status === 'Pending').length

  return (
    <div>
      <h1>Dashboard</h1>

      <div className="card-row">
        <div className="card">
          <h3>{totalEmployees}</h3>
          <p>Total Employees</p>
        </div>

        <div className="card">
          <h3>{activeEmployees}</h3>
          <p>Active Employees</p>
        </div>

        <div className="card">
          <h3>{presentToday}</h3>
          <p>Present Today</p>
        </div>

        <div className="card">
          <h3>{pendingLeaves}</h3>
          <p>Pending Leave Requests</p>
        </div>
      </div>

      <div className="form-box">
        <h3>Welcome to RCM HRMS</h3>
        <p>
          This is a simple HR Management System built for a Revenue
          Cycle Management (RCM) company. 
        </p>
      </div>
    </div>
  )
}

export default Dashboard
