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
    const [myCart, setMyCart] = useState([])
    const addCartItem = (product) => {
        const isExist = myCart.find((item, idx) => item.id == product.id)
        if (isExist) {
            const newCart = myCart.map((item) =>
                item.id == product.id ? { ...item, quantity: item.quantity + 1 } : item
            )

            setMyCart(newCart);
        }
        else {
            setMyCart([...myCart, product])
        }

    }
    useEffect(() => {
        searchFood();
    }, [title])

    const subTotal = myCart.reduce((total, item) => item.price * item.quantity + total, 0)
    const deliveryFess = 20;
    const tax = 0.05 * subTotal;
    const total = subTotal + deliveryFess + tax;
    return (
        <div className='w-full pt-25 min-h-screen bg-slate-200 p-4' >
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
                        <ItemCard key={idx} addCartItem={addCartItem} image={item.food_image} name={item.food_name} type={item.food_type} price={item.price} id={item.id} quantity={item.food_quantity} />
                    )
                    :
                    <h1 className='text-green-600 text-5xl opacity-65 font-bold fixed top-1/2 left-1/2 -translate-1/2 '>No food found</h1>
                }
            </div>


            {/* my orders */}
            <div className={(showCard ? "translate-x-0" : "translate-x-full") + ' w-[40vw] overflow-auto bg-white h-screen transition-all duration-300 fixed top-0 py-8 px-4 right-0'}>
                <header className='flex justify-between items-center mb-10'>
                    <h1 className='text-green-600 font-bold text-xl'>Order items</h1>
                    <RxCross2
                        onClick={() => setShowCard(false)}
                        className='text-2xl cursor-pointer text-black hover:text-gray-600 transition-all duration-300' />
                </header>
                <div className='flex flex-col gap-5'>
                    {myCart.map((item, idx) =>
                        <Card2 name={item.name} image={item.image} price={item.price} quantity={item.quantity} />
                    )}
                </div>
                <div className=' py-5 flex flex-col gap-5 border-t-2 border-b-2 border-t-black border-b-black mt-5'>
                    <div className='flex justify-between items-center text-green-600 font-bold'>
                        <h1 className='text-black'>Subtotal</h1>
                        <h1>Rs {subTotal}/-</h1>
                    </div>
                    <div className='flex justify-between items-center text-green-600 font-bold'>
                        <h1 className='text-black'>Delivery Fess</h1>
                        <h1>Rs {deliveryFess}/-</h1>
                    </div>
                    <div className='flex justify-between items-center text-green-600 font-bold'>
                        <h1 className='text-black'>Tax</h1>
                        <h1>Rs {tax.toFixed(2)}/-</h1>
                    </div>
                </div>
                <div className='flex justify-between mt-5 items-center text-green-600 font-bold'>
                    <h1 className='text-black'>Total</h1>
                    <h1>Rs {total}/-</h1>
                </div>
                <button className='bg-green-500 font-bold w-full py-2 mt-5 hover:bg-green-600 text-xl text-white rounded'>Place order</button>
            </div>
        </div >
    )
}

export default Home
