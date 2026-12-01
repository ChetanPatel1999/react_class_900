import React, { useState } from 'react'
import { createContext } from 'react'

export const ThemeContextObject = createContext() // Create a context object
const ThemeContext = (props) => {
    const [theme, setTheme] = useState('dark') // State to manage the theme

    return (
        <ThemeContextObject.Provider value={{ theme, setTheme }}>
            {props.children}
        </ThemeContextObject.Provider>
    )
}

export default ThemeContext
