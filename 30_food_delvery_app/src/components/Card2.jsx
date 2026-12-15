import React from 'react'
import image1 from '../assets/image1.avif'
import { MdOutlineDeleteForever } from "react-icons/md";
const Card2 = () => {
    return (
        <div className='flex justify-between'>
            <div className='flex justify-center gap-10'>
                <div className='w-30 h-20 overflow-hidden rounded-md'>
                    <img className='w-full h-full object-cover' src={image1} />
                </div>
                <div className='flex flex-col gap-3'>
                    <h1 className='text-green-600 font-bold text-xl'>Chicken shoup</h1>
                    <div className='flex gap-5 justify-center border-2 border-green-600 rounded-md text-green-600 font-bold'>
                        <button className=' px-2' >-</button>
                        <span className='bg-green-200 px-3'>1</span>
                        <button className='px-2' >+</button>
                    </div>
                </div>
            </div>
            <div>
                <h1>Rs 399</h1>
                <MdOutlineDeleteForever />
            </div>
        </div>
    )
}

export default Card2
