import React from 'react'
import { useRef } from 'react'
import { useState } from 'react'

const App = () => {
  let arr = ["raj", "pranay", "mohit", "rohit", "ravi", "utsav"]
  const [user, setUser] = useState("ram")
  let count = useRef(0)    // { current: 0}
  let myref = useRef(null)
  function changeValue() {
    setUser(arr[count.current]);
    count.current++;
    console.log(count.current)
    console.log(myref.current.innerText)
    myref.current.innerText="hello madhur"
    if (count.current > arr.length - 1) {
      count.current = 0;
    }
  }
  return (
    <div>
      <h1>hi i am , {user}</h1>
      <h1 ref={myref} >hello ravi</h1>
      <button onClick={changeValue}>change value</button>
    </div>
  )
}

export default App
