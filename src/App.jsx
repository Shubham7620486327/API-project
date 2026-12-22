import React, { useState } from 'react'

const App = () => {

  const [password,setpassword]=useState('')
  const [length,setlength]=useState('')
  const[text,settext]= useState('')

  const getpassword=()=>{
        
    const Character='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$'
        
    let result=''

      for (let i=0; i<length;i++){

          const random =
          Math.floor(Math.random()*Character.length);

          result+=Character[random]
      }

          setpassword(result)
    }

    const data =()=>{
      navigator.clipboard.writeText(password)
      
    }
    const copy=()=>{
      navigator.clipboard.writeText(text)
    }
  

  
  return (
    <div>
      <h1>Password generate</h1>
      <input type="text"
      placeholder='enter password'
      readOnly 
      value={password}/>

      <br />
     <p >password length :{length}</p>

      <input type="range"
      min="0"
      max="30"
       value={length}
      onChange={(e)=>setlength(Number(e.target.value))} />

      <button onClick={getpassword}>generate</button>
       <button onClick={data}
       disabled ={!password}> copy password</button>

      <input type="text"
      value={text}
      placeholder='enter your text'
      onChange={(e)=>settext(e.target.value)} />
        <button onClick={copy}disabled={!text}>copy btn</button>
    </div>
  )
}


export default App
