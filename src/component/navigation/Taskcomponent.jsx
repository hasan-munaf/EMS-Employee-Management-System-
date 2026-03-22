import React from 'react'

function Taskcomponent() {
  return (
    <div className='flex justify-between gap-5 screen mt-10'>
        <div className='bg-orange-400  w-[45%] px-9 py-6 rounded-xl'>
            <h2 className='text-2xl font-semibold'>0</h2>
            <h3 className='text-xl font-medium'>New Task</h3>
        </div>
        <div className='bg-indigo-600  w-[45%] px-9 py-6 rounded-xl'>
            <h2 className='text-2xl font-semibold'>0</h2>
            <h3 className='text-xl font-medium'>New Task</h3>
        </div>
        <div className='bg-emerald-600  w-[45%] px-9 py-6 rounded-xl'>
            <h2 className='text-2xl font-semibold'>0</h2>
            <h3 className='text-xl font-medium'>New Task</h3>
        </div>
        <div className='bg-pink-600  w-[45%] px-9 py-6 rounded-xl'>
            <h2 className='text-2xl font-semibold'>0</h2>
            <h3 className='text-xl font-medium'>New Task</h3>
        </div>
    </div>
  )
}

export default Taskcomponent