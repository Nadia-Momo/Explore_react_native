import React, { use } from 'react'
//child component

const User = ({fetchUsers}) => {
    const users=use(fetchUsers)
    console.log(users)
  return (
    <div>User:{users.length}</div>
  )
}

export default User