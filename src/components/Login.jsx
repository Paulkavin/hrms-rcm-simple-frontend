import { useState } from 'react'

function Login({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault() // stop page from reloading

    if (username === 'admin' && password === 'admin123') {
      setError('')
      onLogin()
    } else {
      setError('Invalid username or password. (hint: admin / admin123)')
    }
  }

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: '#f2f4f7',
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: 'white',
          padding: '40px',
          borderRadius: '10px',
          boxShadow: '0 1px 6px rgba(0,0,0,0.2)',
          width: '320px',
        }}
      >
        <h2 style={{ marginBottom: '10px', color: '#1f2937' }}>RCM HRMS</h2>
        <p style={{ marginBottom: '20px', color: '#666' }}>Login to continue</p>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ width: '100%', padding: '10px', marginBottom: '12px', borderRadius: '5px', border: '1px solid #ccc' }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: '100%', padding: '10px', marginBottom: '12px', borderRadius: '5px', border: '1px solid #ccc' }}
        />

        {error && <p style={{ color: 'red', marginBottom: '10px', fontSize: '14px' }}>{error}</p>}

        <button
          type="submit"
          className="submit-btn"
          style={{ width: '100%' }}
        >
          Login
        </button>
      </form>
    </div>
  )
}

export default Login
