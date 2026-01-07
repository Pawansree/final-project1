import React from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'

const Navbar = () => {
  return (
    <div className='navbar'>
      {/* App Logo */}
      <img className='logo' src={assets.logo} alt="Food Logo" />
      
      {/* Right Side Title */}
      <h2 style={{color: "#49557e", fontWeight: "600"}}>Admin Panel</h2>

      {/* Profile Image */}
      <img className='profile' src={assets.profile_image} alt="Admin Profile" />
    </div>
  )
}

export default Navbar