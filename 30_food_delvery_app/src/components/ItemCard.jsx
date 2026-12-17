import React from 'react'
import { LuLeafyGreen } from "react-icons/lu";
import { GiChicken } from "react-icons/gi";
import { useContext } from 'react';
import { foodDataContextObject } from '../context/FoodDataContext';
const ItemCard = ({ name, image, type, price, addCartItem, id, quantity }) => {
    const {setShowCard } = useContext(foodDataContextObject);
    return (
        <div className='w-65 h-70 mt-5 p-2 bg-white border-2 border-transparent transition-all duration-300 hover:border-green-500 cursor-pointer rounded-md shadow-md'>
            <div className='w-full rounded-md h-40'>
                <img className='w-full h-full rounded-md object-cover' src={image} />
            </div>
            <div className='mt-2'>
                <h1 className='font-bold'>{name}</h1>
                <div className='flex justify-between items-center mt-3'>
                    <p className=' text-green-600 font-semibold'>Rs {price}/-</p>
                    <p className=' text-green-600 font-semibold flex justify-center items-center gap-1 pe-2'>{type === "veg" ? <LuLeafyGreen /> : <GiChicken />} {type}</p>
                </div>
                <button
                    onClick={() => {
                        addCartItem({ name, image, price, id, quantity })
                        setShowCard(true)
                    }}
                    className='bg-green-300 active:scale-95 w-full mt-3 rounded-md font-semibold cursor-pointer hover:bg-green-400'>Add to Dish</button>
            </div>
        </div>
    )
}

export default ItemCard
