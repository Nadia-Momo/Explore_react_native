import React from 'react'
import './App.css'
import Todo from './Todo'
import Actor from './Actor'
import Batsman from './Batsman'
import { Suspense } from 'react'
import Users from './Users'
import User from './User'
import Friends from './Friends'
import Posts from './Posts'
const App = () => {
const actors=['Bappa raj','Omar sunny','Salman shah','Jasmin','Anwar']
const fetchUsers=fetch('https://jsonplaceholder.typicode.com/users')
.then(res=>res.json())
const fetchFriends=fetch('https://jsonplaceholder.typicode.com/users')
.then(res=>res.json())
const fetchPosts=async()=>{
const res=await fetch('https://jsonplaceholder.typicode.com/posts');
return res.json()
}
const postPromise=fetchPosts()

  const time=50;
  //parent component e component call
  return (
<>
    <h1>React core concepts</h1>
  <Suspense fallback={<h3>Loading.....</h3>}>
    <User fetchUsers={fetchUsers}></User>
  </Suspense>
<Suspense fallback={<h4>posts are coming</h4>}>
<Posts postPromise={postPromise}></Posts>
</Suspense>
  <Suspense fallback={<h3>Waiting.....</h3>}>
   <Friends fetchFriends={fetchFriends}></Friends>
  </Suspense>
  
    <Todo task="Learn react" isDone={true} time={time}></Todo>
    <Todo task="Revise js" isDone={false}></Todo>
    <Todo task="Take a Shower" isDone={false}></Todo>
    {
      actors.map(actor=><Actor actor={actor}></Actor>)
    }
    <Batsman/>
    </>
  )
}
// const {name,runs}={name:"tamim",runs:"5000"}
function Player({name,runs}){
  return (
    <div className='student'>
      <h3>Name:{name}</h3>
      <p>Runs:{runs}</p>
    </div>
  )
}

function Person(props){
  console.log(props)
  const age=17;
  const name="momo"
  return (
    <>
     <h3>Developer:{props.name}</h3>
     <p>Technology:{props.tech}</p>
    <p>I am a person{name} {age}</p>
    </>
   
  )
}
const Sports=()=>{
  return (
    <>
    <h3>Cricket</h3>
    <ul>
      <li></li>
      <li></li>
    </ul>
    <p>Playing and losing</p>
    </>
  )
}
export default App