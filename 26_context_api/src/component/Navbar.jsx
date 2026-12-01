import React from 'react'
import { useContext } from 'react'
import { ThemeContextObject } from '../context/ThemeContext'
const Navbar = () => {
    const { theme, setTheme } = useContext(ThemeContextObject)

    const changeTheme = () => {
        if (theme === 'dark') {
            setTheme('light')   
        } else {
            setTheme('dark')
        }
    }
    return (
        <div className={theme === 'dark' ? 'bg-gray-800 text-white flex justify-between items-center' : 'bg-gray-400 text-gray-800 flex justify-between items-center'}>
            <h1>Hello world institute</h1>
            <button 
            onClick={changeTheme}
            className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded">
                change theme
            </button>
            <div className="space-x-4">
                {theme}
                <a className="hover:text-gray-300" href="/">Home</a>
                <a className="hover:text-gray-300" href="/about">About</a>
                <a className="hover:text-gray-300" href="/contact">Contact</a>
            </div>
        </div>
    )
}

export default Navbar
