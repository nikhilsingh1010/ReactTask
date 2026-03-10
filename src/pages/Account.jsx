import { useContext } from 'react'
import { UserContext } from '../App.jsx'

export default function Account() {
  const { user } = useContext(UserContext)

  const displayName = user?.name || 'Marry Doe'
  const displayEmail = user?.email || 'marry@gmail.com'

  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0]?.toUpperCase())
    .slice(0, 2)
    .join('')

  return (
    <>
      <h2 className="account-header">Account Settings</h2>

      <div className="profile-card">
        <div className="profile-avatar" aria-label="Profile picture">
          <span>{initials || 'MD'}</span>
          <div className="camera-badge" aria-hidden="true">
            <div className="camera-icon" />
          </div>
        </div>

        <div className="profile-text">
          <div className="profile-name">{displayName}</div>
          <div className="profile-email">{displayEmail}</div>
        </div>
      </div>

      <p className="profile-description">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed diam
        nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat,
        sed diam voluptua.
      </p>
    </>
  )
}

