import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {
    const nave = useNavigate();

    const handelchange = () => {
        nave('/Content')
    }

    const handelclick = () => {
        nave(-1)
    }

    return (
          <div className='bg-pink-300 h-screen flex flex-col justify-center items-center gap-2'>
            <h1>this is about page</h1>
            <button className='bg-black text-white w-50 h-10 rounded-2xl'onClick={handelchange}>Next Page</button>
            <button className='bg-black text-white w-50 h-10 rounded-2xl'onClick={handelclick}>Back Page</button>
        </div>
    )
}

export default About