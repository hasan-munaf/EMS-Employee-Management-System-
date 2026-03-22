import React from 'react'
import Header from '../navigation/Header'
import Taskcomponent from '../navigation/Taskcomponent'
import Taskcards from '../taskList/Taskcards'

function EmployeeDashboard() {
  return (
    <div className='p-10 bg-[#1c1c1c] h-screen'>
        <Header />
        <Taskcomponent />
        <Taskcards />
    </div>
  )
}

export default EmployeeDashboard