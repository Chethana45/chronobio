import { useState } from 'react'
import LogForm from './LogForm.jsx'
import Login from './Login.jsx'
import './App.css'

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'))

  const handleLogin = (t) => {
    setToken(t)
  }

  const handleLogout = () => {
    setToken(null)
    localStorage.removeItem('token')
  }

  return (
    <div className="App">
      {token ? (
        <>
          <button onClick={handleLogout} style={{ position: 'absolute', top: 10, right: 10 }}>
            Logout
          </button>
          <LogForm token={token} />
        </>
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </div>
  )
}

export default App
