import React from 'react'

const Friend = ({friend}) => {
console.log(friend)
const {id,name,email,phone,username}=friend;
  return (
  <div className='parent'>
       <div className='card'>
       <h4>Name:{name}</h4> 
       <p>id:{id}</p>
       <p>Email:{email}</p>
       <p>phone:{phone}</p>
       <p>username:{username}</p>
    </div>
  </div>
 
  )
}

export default Friend