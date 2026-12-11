import React from 'react'
import { MdFastfood } from "react-icons/md";
import { FiShoppingBag } from "react-icons/fi";
import { IoSearch } from "react-icons/io5";
const Navbar = ({ title, setTitle, searchFood }) => {

    return (
        <div className='w-full h-20 flex justify-between items-center px-8'>
            <div className='bg-white w-15 h-15 rounded-md flex shadow-md justify-center items-center'>
                <MdFastfood className='text-green-600 text-3xl' />
            </div>
            <div className='flex items-center gap-5 bg-white rounded-md h-15 shadow-md w-[70%] px-4'>
                <IoSearch className='text-green-600 text-3xl' />
                <input
                    onChange={(e) => {
                        searchFood()
                        setTitle(e.target.value)
                    }}
                    value={title}
                    className='w-full text-xl outline-none' type='text' placeholder='Search your dish..' />
            </div>
            <div className='bg-white w-15 h-15 rounded-md flex shadow-md justify-center items-center'>
                <FiShoppingBag className='text-green-600 text-3xl' />
            </div>
        </div>
    )
}

export default Navbar
