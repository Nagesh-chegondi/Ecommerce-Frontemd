import React, { use, useContext } from 'react'
import './Navbar.css'
import logo from  "../Assets/logo.png"
import cart_icon from  "../Assets/cart_icon.png"
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShopContext } from '../Context/ShopContext'
// import { useContext } from 'react'
import { useRef } from 'react'

function Navbar() {
    const [highlit,sethighlit] = useState("shop")
    const {gettotalCartitems} = useContext(ShopContext)
    const menuRef = useRef()
    function dropdown(e){
      menuRef.current.classList.toggle('nav-menu-visible')
      e.target.classList.toggle('open')

    }
  return (
    <div className='navbar'>
        <div className='nav-logo'> <img src={logo} alt="" />
        <p>SHOPPER</p></div>
        <img onClick={dropdown}  className='drop-down' src="chevron.png" alt="" />
        <ul ref={menuRef} className='nav-menu'>
            <li onClick={()=>sethighlit("shop")}> <Link style={{textDecoration:'none', color:'#626262'}} to="/">Shop</Link> {highlit==="shop"?<hr/>:<></>}</li>
            <li onClick={()=>sethighlit("men")}> <Link style={{textDecoration:'none', color:'#626262'}} to="/men">Men</Link>{highlit==="men"?<hr/>:<></>}</li>
            <li onClick={()=>sethighlit("women")}> <Link style={{textDecoration:'none', color:'#626262'}} to="/women">Women</Link>{highlit==="women"?<hr/>:<></>}</li>
            <li onClick={()=>sethighlit("kids")}> <Link style={{textDecoration:'none', color:'#626262'}} to="/kids">Kids</Link> {highlit==="kids"?<hr/>:<></>}</li>
        </ul>
        <div className='nav-login'>
           <Link to="/login"><button>Login</button></Link> 
          <Link to="/cart"><img style={{width:'35px'}} src={cart_icon} alt="" /></Link>  
            <div className='count'>{gettotalCartitems()}</div>

        </div>
   

      
    </div>
  )
}

export default Navbar
