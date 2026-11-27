import React from 'react'
import { useNavigate } from 'react-router-dom'
const Nav2 = () => {
    const navigate = useNavigate();
    return (
        <div className='flex gap-5 h-30 items-center'>
            <button
                onClick={() => {
                    navigate("/")
                }}
                className='bg-green-500 py-4 px-4  font-medium text-2xl'>go to home</button>
            <button
                onClick={() => {
                    navigate(-1)
                }}
                className='bg-green-500 py-4 px-4  font-medium text-2xl'>prev</button>
            <button
                onClick={() => {
                    navigate(1)
                }}
                className='bg-green-500 py-4 px-4  font-medium text-2xl'>next</button>

        </div>
    )
}

export default Nav2

