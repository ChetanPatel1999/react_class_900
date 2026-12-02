import React from 'react'

const NewsItem = ({ title, description, image, url }) => {
    return (
        <div className='w-50' >
            <img src={image} />
            <h1 className='font-bold text-2xl' >{title}</h1>
            <p>{description}</p>
            <a href={url} target='_blank'>Read more</a>
        </div>
    )
}

export default NewsItem
