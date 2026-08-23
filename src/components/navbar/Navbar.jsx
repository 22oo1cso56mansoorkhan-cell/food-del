import React from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png';
import basket_icon from '../../assets/basket_icon.png';
import search_icon from '../../assets/search_icon.png';
import { useNavigate } from 'react-router-dom';
import {useState} from 'react';
import {Link} from 'react-router-dom'
const Navbar = ({setShowLogin}) => {
    const [menu, setMenu] = React.useState("home");
  return (
    <>
    <div className='navbar'>
      <img src={logo} alt="Logo" className='logo' />
      <ul className='navbar-menu'>
        <Link to='/' className={menu==="home" ? "active" : ""} onClick={()=> setMenu("home")}>home</Link>
        <a href="#explore-menu" className={menu==="menu" ? "active" : ""} onClick={()=> setMenu("menu")}>menu</a>
        <a href="#app-download" className={menu==="mobile-app" ? "active" : ""} onClick={()=> setMenu("mobile-app")}>mobile-app</a>
        <a href="#footer" className={menu==="contact us" ? "active" : ""} onClick={()=> setMenu("contact us")}>contact us</a>
      </ul>
      
      <div className='navbar-right'>
        <img src={search_icon} alt="Search" />
        <div className="navbar-search-icon">
            <img src={basket_icon} alt="Basket" />
            <div className='dot'></div>
        </div>
        <button onClick={()=> setShowLogin(true)}>Sign In</button>
        </div>
        
    </div>

    


    </>
  )
}

export default Navbar
