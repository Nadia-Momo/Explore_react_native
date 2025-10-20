import React, { useState } from 'react'

const Batsman = () => {
    const [runs,setRuns]=useState(0)
    const handleSingle=()=>{
       setRuns(runs+1);
    }
    const handleFour=()=>{
      setRuns(runs+4)  
    }
    const handleSix=()=>{
        setRuns(runs+6)
    }
  return (
    <div>
     <h3>Player:Bangla Batsman</h3>  
     <p><small>Six:{}</small></p>
     {
        runs>50 && <p>Your Score:50</p>
     } 
     <h1>Score:{runs}</h1>
     <button onClick={handleSingle}>Singles</button>
     <button onClick={handleFour}>Four</button>
     <button onClick={handleSix}>Six</button>
    </div>
  )
}

export default Batsman