import React from 'react'
import myimg from '../assets/news.jpg'

const NewsItem = ({ title, description, image, url }) => {
    return (
        <div className='w-80 bg-gray-900 text-white p-2 rounded-md' >
            <div className='w-75 h-40 rounded-md overflow-hidden mb-5'>
                <img
                onError={myimg}
                 className='w-full h-full object-cover' src={image?image:myimg} />
            </div>
            <h1 className='font-bold text-xl mb-3' >{title.slice(0, 50)}...</h1>
            <p className='font-medium mb-3 h-20' >{description?description.slice(0, 90):"Technology is transforming education, business, and communication, making our lives easier every day."}...</p>
            <a href={url} className='bg-blue-600 mb-2 block w-25 font-semibold px-2 py-1 rounded' target='_blank'>Read more</a>
        </div>
    )
}

export default NewsItem
