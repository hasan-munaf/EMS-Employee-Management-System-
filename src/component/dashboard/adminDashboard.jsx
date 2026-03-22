import React from 'react'
import Header from '../navigation/Header'
import Createtask from '../navigation/Createtask'
import AllTask from '../navigation/allTask'
const AdminDashboard = () => {
  return (
    <div className='h-screen w-full]'>
        <Header />
        <Createtask/>
        <AllTask />
    </div>
  )
}

export default AdminDashboard