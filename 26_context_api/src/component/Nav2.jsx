import React from 'react'
import { useContext } from 'react'
import { ThemeContextObject } from '../context/ThemeContext'
const Nav2 = () => {
    const { theme } = useContext(ThemeContextObject)
    return (
      <div className={theme === 'dark' ? 'bg-gray-800 text-white mt-5 flex justify-between items-center' : 'bg-gray-400 text-gray-800 mt-5 flex justify-between items-center'}>
            <p className="text-xl text-white">{theme}</p>
            <h1 className="text-3xl text-white">this is second navbar</h1>
        </div>
    )
}

export default Nav2
