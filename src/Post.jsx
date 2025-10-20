import React from 'react'

const Post = ({post}) => {
    console.log(post)
  return (
    <div className='card'>
        <p>{post.body}</p>
    </div>
  )
}

export default Post