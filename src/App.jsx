import { useState, useEffect } from 'react'
import LoginPage from './pages/LoginPage'
import HomePage from './pages/HomePage'

const SESSION_KEY = 'lqt_auth'

export default function App() {
  const [authed, setAuthed] = useState(false)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    const saved = sessionStorage.getItem(SESSION_KEY)
    if (saved === '1') setAuthed(true)
    setChecking(false)
  }, [])

  const handleLogin = () => {
    sessionStorage.setItem(SESSION_KEY, '1')
    setAuthed(true)
  }

  if (checking) return null

  return authed ? <HomePage /> : <LoginPage onLogin={handleLogin} />
}
