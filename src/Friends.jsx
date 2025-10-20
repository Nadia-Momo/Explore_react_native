import React, { use } from 'react'
import Friend from './Friend'

const Friends = ({fetchFriends}) => {
  const friends=use(fetchFriends)
  return (
    <>
     <h3>Friends:{friends.length}</h3>
     {
      friends.map(friend=><Friend friend={friend}></Friend>)
     }
    </>
   
 
  )
}

export default Friends