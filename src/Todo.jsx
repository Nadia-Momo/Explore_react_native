// import React from 'react'

// const Todo = ({task,isDone,time=0}) => {
 
//  if(isDone){
// return (
//     <li>Done:{task} Duration:{time}</li>
//   )
// }
// else{
//   return <li>To be done:{task} Duration:{time}</li>
// }
// }

// export default Todo
//conditional rendering:3 ternary
//conditional? true:fals
import React from 'react'
const Todo = ({task,isDone,time=0}) => {
  
const displayTime=time?time:100;
let listItem;
if(isDone===true){
listItem=<li>Done:{task} time:{displayTime}</li>
}
 else{
  listItem=<li>Pending:{task} time:{displayTime}</li>
 } 
  return listItem
}

export default Todo
