import React, { useState } from 'react'
import Navbar from './component/Navbar'
import NewsBord from './component/NewsBord'

const App = () => {
  const [category, setCategory] = useState("general")
  return (
    <div>
      <Navbar setCategory={setCategory}  />
      <NewsBord category={category}  />
    </div>
  )
}

export default App
