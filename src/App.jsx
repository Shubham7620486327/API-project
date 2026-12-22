import React, { useState } from 'react'

const App = () => {
  const [color,setcolor]=useState('white')
  
  const change=()=>{

  const colors=[
    "black",
    "green",
    "blue"
  ]
  
  const random=
  Math.floor(Math.random()*colors.length)


  setcolor(colors[random])

  }
  return (
    <div
      style={
      {
        backgroundColor:color,
        height:"100vh"
      }
    }
    >
      <h1>color change</h1>
      <button onClick={change}>click</button>
      
    </div>
  )
}

export default App
