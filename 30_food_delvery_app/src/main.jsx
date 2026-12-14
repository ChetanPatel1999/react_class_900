import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import FoodDataContext from './context/FoodDataContext.jsx'


createRoot(document.getElementById('root')).render(
  <FoodDataContext >
    <App />
  </FoodDataContext>
)
