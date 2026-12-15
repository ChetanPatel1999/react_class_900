import React, { useContext, useEffect, useState } from 'react'
import { RxCross2 } from "react-icons/rx";
import Navbar from '../components/Navbar'
import category from '../category'
import ItemCard from '../components/ItemCard'
import { food_items } from '../food'
import { foodDataContextObject } from '../context/FoodDataContext'
import Card2 from '../components/Card2';
const Home = () => {
    const { title, searchFood, foods, displayFoodsCategory, showCard, setShowCard } = useContext(foodDataContextObject);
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


            {/* my orders */}
            <div className={(showCard ? "translate-x-0" : "translate-x-full") + ' w-[40vw] bg-white h-screen transition-all duration-300 fixed top-0 py-8 px-4 right-0'}>
                <header className='flex justify-between items-center mb-10'>
                    <h1 className='text-green-600 font-bold text-xl'>Order items</h1>
                    <RxCross2
                        onClick={() => setShowCard(false)}
                        className='text-2xl cursor-pointer text-black hover:text-gray-600 transition-all duration-300' />
                </header>
                <div>
                    <Card2 />
                </div>
            </div>
        </div>
    )
}

export default Home
