import React, { useContext } from 'react'
import { MdFastfood } from "react-icons/md";
import { FiShoppingBag } from "react-icons/fi";
import { IoSearch } from "react-icons/io5";
import { foodDataContextObject } from '../context/FoodDataContext';
const Navbar = () => {
    const { title, setTitle, showCard, setShowCard } = useContext(foodDataContextObject);
    return (
        <div className='w-full fixed top-0 left-0 bg-slate-200 h-20 flex justify-between items-center px-8'>
            <div className='bg-white w-15 h-15 rounded-md flex shadow-md justify-center items-center'>
                <MdFastfood className='text-green-600 text-3xl' />
            </div>
            <div className='flex items-center gap-5 bg-white rounded-md h-15 shadow-md w-[70%] px-4'>
                <IoSearch className='text-green-600 text-3xl' />
                <input
                    onChange={(e) => {
                        setTitle(e.target.value)
                    }}
                    value={title}
                    className='w-full text-xl outline-none' type='text' placeholder='Search your dish..' />
            </div>
            <div
                onClick={() => setShowCard(true)}
                className='bg-white w-15 h-15 cursor-pointer rounded-md flex shadow-md justify-center items-center'>
                <FiShoppingBag className='text-green-600 text-3xl' />
            </div>
        </div>
    )
}

export default Navbar
