import React from 'react'
import { useParams } from 'react-router'

const users = [
  { id: 1, name: 'Alex', bio: 'Software engineer' },
  { id: 2, name: 'Alice', bio: 'Admin' },
  { id: 3, name: 'Max', bio: 'Manager' },
]

function UserProfile() {
  const { userId } = useParams()
  const user = users.find((u) => u.id === parseInt(userId))

  if (!user) return <h2>User not found</h2>

  return (
    <div style={{ padding: '20px' }}>
      <h1>{user.name}</h1>
      <p>
        <strong>Age:</strong> {user.age}
      </p>
    </div>
  )
}
export default UserProfile
