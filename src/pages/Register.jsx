import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import InputField from '../components/InputField.jsx'
import Button from '../components/Button.jsx'
import { UserContext } from '../App.jsx'

export default function Register() {
  const navigate = useNavigate()
  const { setUser } = useContext(UserContext)

  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [company, setCompany] = useState('')
  const [isAgency, setIsAgency] = useState('yes')

  function handleSubmit(event) {
    event.preventDefault()
    const fakeUser = {
      name: fullName || 'Marry Doe',
      email: email || 'marry@gmail.com',
      phone,
      company,
      isAgency: isAgency === 'yes',
    }
    setUser(fakeUser)
    navigate('/account')
  }

  return (
    <>
      <div className="page-header">
        <h1 className="page-title">Create your PopX account</h1>
      </div>

      <form className="form" onSubmit={handleSubmit}>
        <InputField
          label="Full Name"
          required
          name="fullName"
          value={fullName}
          onChange={setFullName}
          placeholder="Marry Doe"
        />

        <InputField
          label="Phone number"
          required
          name="phone"
          value={phone}
          onChange={setPhone}
          placeholder="Marry Doe"
        />

        <InputField
          label="Email address"
          required
          type="email"
          name="email"
          value={email}
          onChange={setEmail}
          placeholder="Marry Doe"
        />

        <InputField
          label="Password"
          required
          type="password"
          name="password"
          value={password}
          onChange={setPassword}
          placeholder="Marry Doe"
        />

        <InputField
          label="Company name"
          required={false}
          name="company"
          value={company}
          onChange={setCompany}
          placeholder="Marry Doe"
        />

        <div className="field-group">
          <div className="field-label">
            Are you an Agency?
            <span className="required">*</span>
          </div>
          <div className="radio-group">
            <label className="radio-option">
              <input
                className="radio-input"
                type="radio"
                name="agency"
                value="yes"
                checked={isAgency === 'yes'}
                onChange={() => setIsAgency('yes')}
              />
              Yes
            </label>
            <label className="radio-option">
              <input
                className="radio-input"
                type="radio"
                name="agency"
                value="no"
                checked={isAgency === 'no'}
                onChange={() => setIsAgency('no')}
              />
              No
            </label>
          </div>
        </div>

        <div className="button-spacer">
          <Button type="submit">Create Account</Button>
        </div>
      </form>
    </>
  )
}

