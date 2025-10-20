import React, { use } from 'react'

const Users = ({fetchUser}) => {
    const users=use(fetchUser)
    console.log(users)
  return (
    <div>
        <h3>Users:{users.length}</h3>
    </div>
  )
}

export default Users