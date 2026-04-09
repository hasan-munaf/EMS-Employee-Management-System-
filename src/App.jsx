import React, { useContext, useEffect, useState } from 'react'
import Login from './component/auth/Login'
import EmplyeeDashboard from './component/dashboard/emplyeeDashboard'
import AdminDashboard from './component/dashboard/adminDashboard'
import { AuthContext } from './context/AuthProvider'

const App = () => {
  const [user, setUser] = useState(null)
  const [loggedInUserData, setloggedInUserData] = useState(null)
  
  const Authdata = useContext(AuthContext)
  console.log(Authdata?.employee);

  useEffect(() => {
    if (Authdata) {
      const loggedInUserString = localStorage.getItem("loggedInUser")
      if (loggedInUserString) {
        // 1. Parse the string back into an object
        const loggedInUser = JSON.parse(loggedInUserString) 
        setUser(loggedInUser.role)
        
        // Restore employee data on refresh
        if (loggedInUser.role === 'employee' && loggedInUser.data) {
          setloggedInUserData(loggedInUser.data)
        }
      }
    }
  }, [Authdata]);
  
  





  const handleLogin = (email, password) => {
    if (email === 'admin@me.com' && password === '123') {
      setUser('admin');
      localStorage.setItem('loggedInUser',JSON.stringify({role:'admin'})) // what it does is that in localstorage in userlogin admin credentials are reflected.
      // console.log('This is admin'); 
    } else if (Authdata)  {
      const employee = Authdata.employee.find((e)=>email===e.email && e.password===password)
      if (employee) {
        setUser('employee');
        setloggedInUserData(employee)
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: employee })) //here employee is reflected in userlogin.
      }
      
      // console.log('this is user');
    } else {
      alert('Invalid Credentials');
    }
  }



// handleLogin('admin@me.com','123')
  return (
    <>
      {/* 1. Pass handleLogin to the Login component */}
      {!user ? <Login handleLogin={handleLogin} /> : null}
      
      {/* 2. Conditionally render dashboards based on user type */}
      {user === 'admin' ? <AdminDashboard /> : (user === 'employee' ? <EmplyeeDashboard data={loggedInUserData}/> : null)}   // this condition checks wheather user is admin or not if it is admin then open admin dashboard else open user dashboard.
    </>
  )
}

export default App