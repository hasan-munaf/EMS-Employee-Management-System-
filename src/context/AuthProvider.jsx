import React, { createContext, useState, useEffect } from 'react'
// Make sure you import BOTH functions!
import { getLocalStorage, setLocalStorage } from '../utils/localstorage' 

export const AuthContext = createContext()

const AuthProvider = ({children}) => {
  const [userData, setUserData] = useState(null)

  // useEffect runs when the component first mounts
  useEffect(() => {
    // 1. First, we SET the data into local storage
    // (In a real app you'd only do this if storage was empty, but this is fine for now)
    setLocalStorage() 

    // 2. NOW we GET the data, and it won't be null!
    const { employee, admin } = getLocalStorage()
    
    // 3. We update our React state with the retrieved data
    setUserData({ employee, admin })
    
    
  }, []) // Empty dependency array means this only runs ONCE on startup

  return (
    <div>
        {/* Pass the userData state down through the context */}
        <AuthContext.Provider value={userData}>
            {children}
        </AuthContext.Provider>
    </div>
  )
}

export default AuthProvider