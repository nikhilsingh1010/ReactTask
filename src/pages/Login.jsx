import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import InputField from '../components/InputField.jsx'
import Button from '../components/Button.jsx'
import { UserContext } from '../App.jsx'

export default function Login() {
  const navigate = useNavigate()
  const { setUser } = useContext(UserContext)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const fakeUser = {
      name: 'Marry Doe',
      email: email || 'marry@gmail.com',
      phone: '',
      company: '',
      isAgency: true,
    }
    setUser(fakeUser)
    navigate('/account')
  }

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">Signin to your PopX account</h1>
        <p className="page-subtitle">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
      </div>

      <form className="form" onSubmit={handleSubmit}>
        <InputField
          label="Email Address"
          required
          type="email"
          name="email"
          value={email}
          onChange={setEmail}
          placeholder="Enter email address"
        />

        <InputField
          label="Password"
          required
          type="password"
          name="password"
          value={password}
          onChange={setPassword}
          placeholder="Enter password"
        />

        <div className="button-spacer">
          <Button type="submit" variant="secondary">
            Login
          </Button>
        </div>
      </form>
    </>
  )
}

