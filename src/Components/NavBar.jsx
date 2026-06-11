import React from 'react'
import { NavLink } from 'react-router-dom'

const NavBar = () => {
  return (
       
   <div className="navbar">
    <ol>
      <li><NavLink to="/">HOME</NavLink></li>
      <li><NavLink to="/display/">Questions</NavLink></li>
      <li><NavLink to="/add/">Add Q/A</NavLink></li>
    </ol>
   </div>
    
  )
}

export default NavBar
