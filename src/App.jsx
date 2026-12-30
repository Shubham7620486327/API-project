
import React, { useState } from 'react'
import "./App.css"

const App = () => {

  const [user, setuser] = useState(null)

  const getshow= async () => {

    const response = await fetch(
      "https://randomuser.me/api/"
    )

    const data = await response.json()

    setuser(data.results[0])
  }

  return (
    <div>
      <h1>Random-user-detail</h1>


      <button onClick={getshow}>Show</button>

      {user && (
        <div>

          <img src={user.picture.large} />

          <h2>{user.name.first} {user.name.last}</h2>

          <p>{user.email}</p>

          <p>{user.location.country}</p>

          <p>{user.phone}</p>

        </div>
      )}
    </div>
  )
}

export default App
