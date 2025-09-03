import React from 'react'
import Home from './pages/Home'
import { Toaster } from 'react-hot-toast'

const App = () => {
  
  return (
    <div className='min-h-screen bg-[#F0F9FF] text-gray-800 dark:bg-gray-900 dark:text-white transition-colors duration-300 '>
      <Toaster position="top-center" />
      <Home />
    </div>
  )
}

export default App