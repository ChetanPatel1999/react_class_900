import React from 'react'
import image1 from '../assets/image1.avif'
import { MdOutlineDeleteForever } from "react-icons/md";
const Card2 = ({ name, price, quantity, image }) => {
    return (
        <div className='flex justify-between shadow-md rounded-lg p-4'>
            <div className='flex justify-center gap-10'>
                <div className='w-30 h-20 overflow-hidden rounded-md'>
                    <img className='w-full h-full object-cover' src={image} />
                </div>
                <div className='flex flex-col gap-3'>
                    <h1 className='text-green-600 font-bold text-xl'>{name}</h1>
                    <div className='flex gap-5 justify-center border-2 border-green-600 rounded-md text-green-600 font-bold'>
                        <button className=' px-2' >-</button>
                        <span className='bg-green-200 px-3'>{quantity}</span>
                        <button className='px-2' >+</button>
                    </div>
                </div>
            </div>
            <div className='flex flex-col justify-between pb-4 items-center' >
                <h1 className='text-green-600 font-bold'>Rs {price}</h1>
                <MdOutlineDeleteForever className='text-red-600 text-2xl' />
            </div>
        </div>
    )
}

export default Card2
