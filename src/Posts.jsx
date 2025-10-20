import React, { use } from 'react'
import Post from './Post'

const Posts = ({postPromise}) => {
    const posts=use(postPromise)
    console.log(posts)
  return (
    <div>
     <h2>All posts are here:{posts.length}</h2>   
      {
       posts.map(post=><Post post={post}></Post>) 
      }
      </div>
  )
}

export default Posts