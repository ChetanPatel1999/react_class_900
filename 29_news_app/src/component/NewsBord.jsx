import React, { useEffect, useState } from 'react'
import NewsItem from './NewsItem';

const NewsBord = ({ category }) => {
  const [articals, setArticals] = useState([])
  async function getnews() {
    let response = await fetch(`https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${import.meta.env.VITE_API_KEY}`);
    let data = await response.json();
    console.log(data.articles)
    setArticals(data.articles);
  }
  useEffect(() => {
    getnews();
  }, [category])

  return (
    <div className=''>
      <h1 className='text-center mt-2 text-gray-800 font-bold text-2xl'>Latest <span className='bg-red-600 text-xl text-white rounded-md px-2' >News</span></h1>
      <div className='flex flex-wrap gap-5 items-center justify-center mt-5' >
        {articals.length > 1 ?
          articals.map((news, idx) => <NewsItem key={idx} title={news.title} image={news.urlToImage} url={news.url} description={news.description} />)
          :
          <h1 className='font-bold text-5xl fixed top-1/2 lef-1/2'>loding...</h1>
        }
      </div>
    </div>
  )
}

export default NewsBord
