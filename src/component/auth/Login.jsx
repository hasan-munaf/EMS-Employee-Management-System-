import React, { useState } from 'react'

const Login = ({handleLogin}) => {

const [email, setemail] = useState('')
const [password, setpassword] = useState('')

  const Formhandler = (e) =>{  // here event parameter has been catched. through onsubmit listner 
    e.preventDefault()
    // console.log("email is ...",email); // this part is for checking the code for possible error wheather the element is caught or not.
    // console.log("password is ...",password);

    handleLogin(email,password)
    setemail('')
    setpassword('')
  }


  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className='border-2 rounded-xl border-emerald-600 p-20'>
        <form className='flex flex-col' onSubmit={(e)=>{
          Formhandler(e);
        }}>
          <input value={email} onChange={(e)=>{
            setemail(e.target.value);
          }} required className='text-gray-300 placeholder:text-gray-400 mt-10 outline-none bg-transparent border-2 border-emerald-600 px-4 py-3 rounded-full text-xl' 
          type="email" placeholder='Enter your Email' 
          />

          <input 
          value={password}
          onChange={(e)=>{
            setpassword(e.target.value);
          }}    
          required className='text-gray-300 placeholder:text-gray-400 mt-10 outline-none bg-transparent border-2 border-emerald-600 px-4 py-3 rounded-full text-xl'
          type="password" placeholder='Enter Password'
          />
          
          <button className='text-white mt-5 outline-none border-2 bg-emerald-600 px-8 py-2 rounded-full text-lg w-fit self-center hover:bg-emerald-700 transition-all'>login</button>
        </form>
      </div>
    </div>
  )
}

export default Login