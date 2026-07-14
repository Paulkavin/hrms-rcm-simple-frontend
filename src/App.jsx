import { useState } from 'react'
import './App.css'
import Login from './components/Login'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import Employees from './components/Employees'
import Attendance from './components/Attendance'
import Leaves from './components/Leaves'

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const [currentPage, setCurrentPage] = useState('dashboard')


  const [employees, setEmployees] = useState([
    {
      id: 1,
      empId: 'RCM001',
      name: 'Arun Kumar',
      department: 'AR Calling',
      designation: 'AR Caller',
      email: 'arun.kumar@example.com',
      phone: '9876543210',
      joiningDate: '2023-01-10',
      status: 'Active',
    },
    {
      id: 2,
      empId: 'RCM002',
      name: 'Priya Sharma',
      department: 'Medical Coding',
      designation: 'Coder',
      email: 'priya.sharma@example.com',
      phone: '9876543211',
      joiningDate: '2022-06-15',
      status: 'Active',
    },
    {
      id: 3,
      empId: 'RCM003',
      name: 'Karthik Raja',
      department: 'Billing',
      designation: 'Billing Executive',
      email: 'karthik.raja@example.com',
      phone: '9876543212',
      joiningDate: '2021-11-01',
      status: 'Active',
    },
  ])

  const [attendance, setAttendance] = useState([])


  const [leaves, setLeaves] = useState([])


  function handleLogin() {
    setIsLoggedIn(true)
  }

  function handleLogout() {
    setIsLoggedIn(false)
    setCurrentPage('dashboard')
  }


  function addEmployee(newEmp) {
    setEmployees([...employees, newEmp])
  }


  function deleteEmployee(id) {
    setEmployees(employees.filter((emp) => emp.id !== id))
  }


  function markAttendance(record) {
    setAttendance([...attendance, record])
  }

  
  function addLeave(leave) {
    setLeaves([...leaves, leave])
  }


  function updateLeaveStatus(id, newStatus) {
    setLeaves(
      leaves.map((lv) => (lv.id === id ? { ...lv, status: newStatus } : lv))
    )
  }


  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <div className="app-container">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} onLogout={handleLogout} />

      <div className="main-content">
        {currentPage === 'dashboard' && (
          <Dashboard employees={employees} attendance={attendance} leaves={leaves} />
        )}

        {currentPage === 'employees' && (
          <Employees
            employees={employees}
            addEmployee={addEmployee}
            deleteEmployee={deleteEmployee}
          />
        )}

        {currentPage === 'attendance' && (
          <Attendance
            employees={employees}
            attendance={attendance}
            markAttendance={markAttendance}
          />
        )}

        {currentPage === 'leaves' && (
          <Leaves
            employees={employees}
            leaves={leaves}
            addLeave={addLeave}
            updateLeaveStatus={updateLeaveStatus}
          />
        )}
      </div>
    </div>
  )
}

export default App
