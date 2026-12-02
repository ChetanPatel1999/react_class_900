import React from 'react'

const Navbar = () => {
  return (
    <div className='bg-gray-800 h-18 flex gap-10 px-10 items-center'  >
      <button className='text-gray-800 font-bold h-8 cursor-pointer text-lg bg-white px-3 rounded-md'>NewsMsg</button>
      <button className='text-white cursor-pointer text-lg'>Technology</button>
      <button className='text-white cursor-pointer text-lg'>Business</button>
      <button className='text-white cursor-pointer text-lg'>Health</button>
      <button className='text-white cursor-pointer text-lg'>Sports</button>
      <button className='text-white cursor-pointer text-lg'>Entertainment</button>
    </div>
  )
}

export default Navbar
