import React from 'react'

function Header() {
  return (
    <div className='flex items-end justify-between'>
      <h1 className='text-2xl text-gray-300 font-medium'>Hello <br /><span className='text-3xl font-semibold'>Munaf 🥷</span></h1>
    
    <button className='text-gray-200 bg-red-600 text-lg font-medium px-5 py-2 rounded-lg'>Log Out</button>

    </div>
  )
}

export default Header