import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import category from '../category'
import ItemCard from '../components/ItemCard'
import { food_items } from '../food'
const Home = () => {
    const [foods, setFoods] = useState(food_items)
    const [title, setTitle] = useState("")
    const displayFoodsCategory = (category) => {
        if (category == "All") {
            setFoods(food_items);
        }
        else {
            const newFoods = food_items.filter((food) => category == food.food_category)
            setFoods(newFoods)
        }
    }

    const searchFood = () => {
        const myFoods = food_items.filter((food) => food.food_name.toLowerCase().includes(title.toLowerCase()))
        setFoods(myFoods);
    }
    console.log(category)
    return (
        <div className='w-full min-h-screen bg-slate-200 p-4' >
            <Navbar title={title} setTitle={setTitle} searchFood={searchFood} />

            {/* food categoury render  */}
            <div className='flex justify-center flex-wrap items-center gap-10 mt-5'>

                {category.map((item, idx) =>
                    <div
                        onClick={() => displayFoodsCategory(item.name)}
                        className='bg-white w-25 h-25 cursor-pointer hover:bg-green-200 transition-all duration-300 rounded-md shadow-md flex flex-col justify-center items-center gap-3' >
                        {item.icon}
                        <h1 className='font-bold'>{item.name}</h1>
                    </div>
                )}
            </div>

            {/* food items render */}
            <div className='flex justify-center flex-wrap items-center gap-5'>
                {foods.map((item, idx) =>
                    <ItemCard key={idx} image={item.food_image} name={item.food_name} type={item.food_type} price={item.price} />
                )}
            </div>
        </div>
    )
}

export default Home
