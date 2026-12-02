import React, { useEffect, useState } from 'react'
import NewsItem from './NewsItem';

const NewsBord = () => {
  const [articals, setArticals] = useState([])
  async function getnews() {
    let response = await fetch(`https://newsapi.org/v2/top-headlines?country=us&apiKey=${import.meta.env.VITE_API_KEY}`);
    let data = await response.json();
    console.log(data.articles)
    setArticals(data.articles);
  }
  useEffect(() => {
    getnews();
  }, [])

  return (
    <div className=''>
      <h1 className='text-center mt-2 text-gray-800 font-bold text-2xl'>Latest <span className='bg-red-600 text-xl text-white rounded-md px-2' >News</span></h1>
      <div  >
        {articals.map((news, idx) => <NewsItem title={news.title} image={news.urlToImage} url={news.url} description={news.description} />)}
      </div>
    </div>
  )
}

export default NewsBord
