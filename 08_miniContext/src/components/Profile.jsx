import React from 'react'
import userContext from '../context/UserContext'
import { useContext } from 'react'

// data access kar rhe hai

function Profile() {
  const {user}=useContext(userContext)

  if(!user) return <div>please login</div>
  return <div>welcome {user.username}</div>
}

export default Profile
