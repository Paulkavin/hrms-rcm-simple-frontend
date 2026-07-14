function Sidebar({ currentPage, setCurrentPage, onLogout }) {
  return (
    <div className="sidebar">
      <h2>RCM HRMS</h2>

      <button
        className={currentPage === 'dashboard' ? 'active' : ''}
        onClick={() => setCurrentPage('dashboard')}
      >
        Dashboard
      </button>

      <button
        className={currentPage === 'employees' ? 'active' : ''}
        onClick={() => setCurrentPage('employees')}
      >
        Employees
      </button>

      <button
        className={currentPage === 'attendance' ? 'active' : ''}
        onClick={() => setCurrentPage('attendance')}
      >
        Attendance
      </button>

      <button
        className={currentPage === 'leaves' ? 'active' : ''}
        onClick={() => setCurrentPage('leaves')}
      >
        Leave Requests
      </button>

      <button className="logout-btn" onClick={onLogout}>
        Logout
      </button>
    </div>
  )
}

export default Sidebar
