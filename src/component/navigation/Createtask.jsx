import React from 'react'

const Createtask = () => {
  return (

    <div className='p-10 bg-[#1c1c1c]'>
    <form className='flex flex-wrap w-full bg-gray-900 p-8 rounded-xl items-start justify-between'>
        <div className='w-1/2'>
        <div>
          <h3 className='text-sm text-gray-200 mb-0.5'>Task Title</h3>
          <input type="text" placeholder='Make a UI Design 'className='text-sm placeholder:text-gray-400 text-gray-300 py-1 px-2 w-4/5 rounded-outline-none bg-teansparent border-[1px] border-gray-400 mb-4' />
        </div>

        <div> 
          <h3 className='text-sm text-gray-200 mb-0.5'>Date</h3>
          <input type="date"className='text-gray-400 text-gray-300 text-sm py-1 px-2 w-4/5 rounded-outline-none bg-teansparent border-[1px] border-gray-400 mb-4'/>
        </div>

        <div>
          <h3 className='text-sm text-gray-200 mb-0.5'>Assign To</h3>
          <input type="text" placeholder='Employee name'className='text-sm placeholder:text-gray-400 text-gray-300 py-1 px-2 w-4/5 rounded-outline-none bg-teansparent border-[1px] border-gray-400 mb-4' />
        </div>

        <div>
          <h3 className='text-sm text-gray-200 mb-0.5'>Category</h3>
          <input type="text" placeholder='design,dev,etc'className='text-sm placeholder:text-gray-400 text-gray-300 py-1 px-2 w-4/5 rounded-outline-none bg-teansparent border-[1px] border-gray-400 mb-4' />
        </div>
        </div>

        
       <div className='w-2/5 flex-col items-start'> 
          <h3 className='text-sm text-gray-200 mb-0.5'>Description</h3>
          <textarea name="" id="" cols="30" rows="10" className='text-sm placeholder:text-gray-400 text-gray-300 py-1 px-2 w-full rounded-outline-none bg-teansparent border-[1px] border-gray-400 mb-4'></textarea>
          <button className='bg-slate-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 mr-32 w-full'>Create Task</button>
        </div>

      
      </form>
    </div>
  )
}

export default Createtask  