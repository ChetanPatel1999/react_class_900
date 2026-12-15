import React, { createContext } from 'react'
import { food_items } from '../food';
import { useState } from 'react';
export const foodDataContextObject = createContext();
const FoodDataContext = ({ children }) => {
    const [foods, setFoods] = useState(food_items)
    const [title, setTitle] = useState("")
    const [showCard, setShowCard] = useState(false)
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

    return (
        <div>
            <foodDataContextObject.Provider value={{ title, foods, setTitle, setFoods, displayFoodsCategory, searchFood, showCard, setShowCard }} >
                {children}
            </foodDataContextObject.Provider>
        </div >
    )
}

export default FoodDataContext
