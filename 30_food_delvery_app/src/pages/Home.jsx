import React, { useContext, useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import category from '../category'
import ItemCard from '../components/ItemCard'
import { food_items } from '../food'
import { foodDataContextObject } from '../context/FoodDataContext'
const Home = () => {
    const { title, searchFood, foods, displayFoodsCategory } = useContext(foodDataContextObject);
    useEffect(() => {
        searchFood();
    }, [title])

    return (
        <div className='w-full min-h-screen bg-slate-200 p-4' >
            <Navbar />

            {/* food categoury render  */}
            {title.length > 0 ? null :
                <div className='flex justify-center flex-wrap items-center gap-10 mt-5'>

                    {category.map((item, idx) =>
                        <div
                            key={idx}
                            onClick={() => displayFoodsCategory(item.name)}
                            className='bg-white w-25 h-25 cursor-pointer hover:bg-green-200 transition-all duration-300 rounded-md shadow-md flex flex-col justify-center items-center gap-3' >
                            {item.icon}
                            <h1 className='font-bold'>{item.name}</h1>
                        </div>
                    )}
                </div>
            }

            {/* food items render */}
            <div className='flex justify-center flex-wrap items-center gap-5'>
                {foods.length > 0 ?
                    foods.map((item, idx) =>
                        <ItemCard key={idx} image={item.food_image} name={item.food_name} type={item.food_type} price={item.price} />
                    )
                    :
                    <h1 className='text-green-600 text-5xl opacity-65 font-bold fixed top-1/2 left-1/2 -translate-1/2 '>No food found</h1>
                }
            </div>
        </div>
    )
}

export default Home
