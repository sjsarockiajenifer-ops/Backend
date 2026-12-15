import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    const navigate = useNavigate();
    const clikheir=()=>{
navigate ('/About')
    }
  return (
    <div className='bg-amber-900 h-screen flex flex-col justify-center items-center '>
      <h1>thiis is home page</h1>
      <button className='bg-amber-100 w-50 h-10 rounded-2xl'onClick={clikheir}>move to next page</button>
    </div>
  )
}

export default Home
