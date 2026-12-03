import React from 'react'

const Navbar = ({ setCategory }) => {
  return (
    <div className='bg-gray-800 h-18 flex gap-10 px-10 items-center'  >
      <button
        onClick={() => {
          
          setCategory("general")
        }}
        className='text-gray-800 font-bold h-8 cursor-pointer text-lg bg-white px-3 rounded-md'>NewsMsg</button>
      <button
        onClick={() => {
          
          setCategory("technology")
        }}
        className='text-white cursor-pointer text-lg'>Technology</button>
      <button
        onClick={() => {
          
          setCategory("business")
        }}
        className='text-white cursor-pointer text-lg'>Business</button>
      <button
        onClick={() => {
          
          setCategory("health")
        }}
        className='text-white cursor-pointer text-lg'>Health</button>
      <button
        onClick={() => {
          
          setCategory("sports")
        }}
        className='text-white cursor-pointer text-lg'>Sports</button>
      <button
        onClick={() => {
          
          setCategory("entertainment")
        }}
        className='text-white cursor-pointer text-lg'>Entertainment</button>
    </div>
  )
}

export default Navbar
