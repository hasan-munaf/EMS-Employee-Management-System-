import React, { useContext, useEffect, useState } from 'react'
import Login from './component/auth/login'
import EmplyeeDashboard from './component/dashboard/emplyeeDashboard'
import AdminDashboard from './component/dashboard/adminDashboard'
import { AuthContext } from './context/AuthProvider'

const App = () => {
  const [user, setUser] = useState(null)

  const handleLogin = (email, password) => {
    if (email === 'admin@me.com' && password === '123') {
      setUser('admin');
      // console.log('This is admin'); 
    } else if (email === 'user@me.com' && password === '123') {
      setUser('employee');
      // console.log('this is user');
    } else {
      alert('Invalid Credentials');
    }
  }

  const data = useContext(AuthContext)
  console.log(data);

// handleLogin('admin@me.com','123')
  return (
    <>
      {/* 1. Pass handleLogin to the Login component */}
      {!user ? <Login handleLogin={handleLogin} /> : null}
      
      {/* 2. Conditionally render dashboards based on user type */}
      {user === 'admin' ? <AdminDashboard /> : (user === 'employee' ? <EmplyeeDashboard /> : null)}   // this condition checks wheather user is admin or not if it is admin then open admin dashboard else open user dashboard.
    </>
  )
}

export default App