import { useNavigate } from 'react-router-dom'
import Button from '../components/Button.jsx'

export default function Welcome() {
  const navigate = useNavigate()

  return (
    <div className="welcome-page">
      <div className="page-header">
        <h1 className="page-title">Welcome to PopX</h1>
        <p className="page-subtitle">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </div>

      <div className="welcome-actions">
        <Button onClick={() => navigate('/register')}>Create Account</Button>
        <Button variant="secondary" onClick={() => navigate('/login')}>
          Already Registered? Login
        </Button>
      </div>
    </div>
  )
}

