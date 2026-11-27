import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <div className='navbar'>
            <h2 className='font-bold text-2xl'>Hello wolrd institue</h2>
            <div>
                <Link to='/'>Home</Link>
                <Link to='/about'>About</Link>
                <Link to='/contact'>Contact</Link>
                <Link to='/product'>Product</Link>
                <Link to='/courses'>Courses</Link>
            </div>
        </div>
    )
}

export default Navbar
