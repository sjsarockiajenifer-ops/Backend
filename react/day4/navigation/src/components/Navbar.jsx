import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <h1>navbar</h1>
      <link to="/">Home</link>
      <NavLink to="/Student">student</NavLink>
      <NavLink to="/Contact">Contact</NavLink>
      <NavLink to="/About">About</NavLink>
    </div>
  )
}

export default Navbar
