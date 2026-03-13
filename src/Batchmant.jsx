import { useState } from "react"

export default function Batsman(){
  const [runs,setRuns]= useState(0)

  const handleSingle=()=>{
    const updatedRuns = runs + 1;
    setRuns(updatedRuns);
  }

  const handelFour=()=>{
    const updetedRuns=runs+ 4;
    setRuns(updetedRuns);
  }
  const handelSix=()=>{
    const updetRuns = runs + 6;
    setRuns(updetRuns);
  }
  return(
    <div>
      <h3>Player:Bangla Batsman</h3>
      {
        runs >50 && <p>Your Score:50</p>
      }
      <h1>Score:{runs}</h1>
      <button onClick={handleSingle}>Single</button>
      <button onClick={handelFour}>Four</button>
      <button onClick={handelSix}>Six</button>
    </div>
  )
}