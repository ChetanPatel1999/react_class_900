import React from 'react'
import { useState } from 'react'
import Card from './component/Card'
const App = () => {
  const [user, setUser] = useState("ram")
  const [age, setAge] = useState(56)
  return (
    <div>
      <Card user={user} age={age} setAge={setAge} setUser={setUser} />
      <h1>app : {user}</h1>
      <h1>app : {age}</h1>
    </div>
  )
}

export default App
