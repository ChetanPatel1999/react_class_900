import React from 'react'
import Navbar from '../components/Navbar'
import category from '../category'
import ItemCard from '../components/ItemCard'
import { food_items } from '../food'
const Home = () => {
    console.log(category)
    return (
        <div className='w-full min-h-screen bg-slate-200 p-4' >
            <Navbar />

            {/* food categoury render  */}
            <div className='flex justify-center items-center gap-10 mt-5'>

                {category.map((item, idx) =>
                    <div className='bg-white w-25 h-25 cursor-pointer hover:bg-green-200 transition-all duration-300 rounded-md shadow-md flex flex-col justify-center items-center gap-3' >
                        {item.icon}
                        <h1 className='font-bold'>{item.name}</h1>
                    </div>
                )}
            </div>

            {/* food items render */}
            <div className='flex justify-center flex-wrap items-center gap-5'>
                {food_items.map((item, idx) =>
                    <ItemCard image={item.food_image} name={item.food_name} type={item.food_type} price={item.price} />
                )}
            </div>
        </div>
    )
}

export default Home
