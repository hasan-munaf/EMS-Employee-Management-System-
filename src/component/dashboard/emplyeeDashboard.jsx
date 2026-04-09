import React from 'react'
import Header from '../navigation/Header'
import Taskcomponent from '../navigation/Taskcomponent'
import Taskcards from '../taskList/Taskcards'

function EmployeeDashboard({data}) {
  return (
    <div className='p-10 bg-[#1c1c1c] h-screen'>
        <Header data={data}/>
        <Taskcomponent data={data}/>
        <Taskcards data={data}/>
    </div>
  )
}

export default EmployeeDashboard