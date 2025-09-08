'use client'
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import {toast} from "react-hot-toast"
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function SignupPage() {
  const router = useRouter()
  const [user, setUser]  = useState({
    email:"",
    password: "",
    username: ""
  })

  const [buttonDisabled,setButtonDisabled] = useState(false)
  const [loading,setLoading] = useState(false)

  const onSignup = async ()=> {
    try {
      setLoading(true)
      const response = await axios.post("/api/users/signup", user)
      console.log("Signup success", response.data);
      router.push("/login")

    } catch (error:any) {
      console.log("Signup failed", error);
      toast.error(error.response?.data?.error || "Signup failed")
    }
  }

  useEffect(()=> {
    if(user.email.length > 0 && user.password.length > 0 && user.username.length > 0){
      setButtonDisabled(false)
    }else{
      setButtonDisabled(true)
    }

  },[user])  //user is dependency array, if theres any change in the array, it induces a change in the useEffect function

  return (
    <div className='flex flex-col items-center justify-center min-h-screen py-2'>
      <h1>{loading?"Proccessing" : "Signup"}</h1>
      <hr/>
      <label htmlFor="username">username</label>
      <input
      className=''
      id='username'
      value={user.username}
      onChange={(e) => setUser({...user,username: e.target.value})}
      placeholder='username'      
      type="text"/>

      <hr/>
      <label htmlFor="email">email</label>
      <input
      className=''
      id='email'
      value={user.email}
      onChange={(e) => setUser({...user,email: e.target.value})}
      placeholder='email'      
      type="text"/>
      <hr/>

      <label htmlFor="password">password</label>
      <input
      className=''
      id='password'
      value={user.password}
      onChange={(e) => setUser({...user,password: e.target.value})}
      placeholder='password'      
      type="text"/>

      <button onClick={onSignup}
      className='p-2 border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600'>
        {buttonDisabled? "Please fill all the fields" : "Signup"}
      </button>

      <Link href="/login" className="text-blue-500 hover:text-blue-700 underline mt-4">
        Visit login page
      </Link>

    </div>
  )
}


