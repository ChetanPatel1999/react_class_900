import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Product = () => {
    return (
        <div>
            <div className='flex justify-center gap-20 items-center h-20'>
                <Link className='text-2xl underline' to="man">Men collection</Link>
                <Link className='text-2xl underline' to="women">Women collection</Link>
                <Link className='text-2xl underline' to="kid">Kids collection</Link>
            </div>
            <Outlet />
        </div>

    )
}

export default Product
