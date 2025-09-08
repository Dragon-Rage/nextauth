'use client'
import React, { useState } from 'react'
import axios from 'axios'
import Link from 'next/link'
import {toast} from "react-hot-toast"
import { useRouter } from 'next/navigation'
export default function ProfilePage() {
  const router = useRouter()
  const [data, setData] = useState("")

  const getUserDetails = async ()=>{
    const response = await axios.post("/api/users/me")
    console.log(response.data.data._id)
    setData(response.data.data._id)

  }

  const logout = async () =>{
    try {
      await axios.get('/api/users/logout')
      toast.success("logout success")
      router.push("/login")
    } catch (error:any) {
      console.log(error.message);
      toast.error(error.message)
    }
  }
  

  return (
    <div className='flex flex-col items-center justify-center min-h-screen py-2'>
      <h1>Profile Page</h1>
      <hr/>
      <h2>{data===""?"Nothing":<Link href={`/profile/${data}`}>{data}</Link>}</h2> 
      <button 
      className='bg-blue-500 hover:bg-blue-700 font-bold text-white px-4 py-2 rounded-md mt-4'
      onClick={logout}>Logout</button>
      <button 
      className='bg-green-500 hover:bg-green-700 font-bold text-white px-4 py-2 rounded-md mt-4'
      onClick={getUserDetails}>Get User Details</button>
    </div>                                                                            //////////////
  )
}