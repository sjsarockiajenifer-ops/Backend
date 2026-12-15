import React from 'react'
import { useNavigate } from 'react-router-dom'

const Content = () => {
    const nave=useNavigate();
    const handelclick=()=>{
nave(-1)
    }
  return (
    <div className='bg-gray-600 h-screen flex flex-col justify-center items-center gap-2'>
      <h1>thiis is contect page</h1>
      <button className='bg-amber-100 w-50 h-10 rounded-2xl'onClick={handelclick}>back page</button>
    </div>
  )
}

export default Content


