import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
    return (
        <div className='navbar'>
            <h2>Hello World Institute</h2>
            <div>
                {/* <a href="/">home</a>
                <a href="/about">about</a>
                <a href="/contact">contact</a>
                <a href="/product">product</a> */}
                <Link to='/' >Home</Link>
                <Link to='/about' >About</Link>
                <Link to='/contact' >Contact</Link>
                <Link to='/product' >Product</Link>

            </div>
        </div>
    )
}

export default Navbar
