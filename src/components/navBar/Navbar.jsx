import React from 'react'
import './Navbar.css'

const Navbar = () => {
  return (
    <div className='nav-container'>
      <nav className='navbar'>
        <img className='navbar-logo' src="./logo.svg" alt="logo" />
        <h2 className='navbar-cart'>🛒</h2>
      </nav>
    </div>
  )
}

export default Navbar