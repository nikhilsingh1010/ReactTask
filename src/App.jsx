import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { createContext, useMemo, useState } from 'react'
import Welcome from './pages/Welcome.jsx'
import Register from './pages/Register.jsx'
import Login from './pages/Login.jsx'
import Account from './pages/Account.jsx'
import './App.css'

export const UserContext = createContext(null)

function AppShell({ children }) {
  return (
    <div className="app-shell">
      <div className="app-scroll">{children}</div>
    </div>
  )
}

function App() {
  const [user, setUser] = useState(null)

  const value = useMemo(
    () => ({
      user,
      setUser,
    }),
    [user],
  )

  return (
    <BrowserRouter>
      <UserContext.Provider value={value}>
        <AppShell>
          <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/account" element={<Account />} />
          </Routes>
        </AppShell>
      </UserContext.Provider>
    </BrowserRouter>
  )
}

export default App
