import React from 'react'
import Navbar from '../components/Navbar'
import category from '../category'

const Home = () => {
    console.log(category)
    return (
        <div className='w-full min-h-screen bg-slate-200 p-4' >
            <Navbar />

            <div>

                {category.map((item, idx) => 
                    <div >
                        {item.icon}
                        <h1>{item.name}</h1>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Home
