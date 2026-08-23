import React from 'react'

import './Footer.css'
import { assets } from '../../assets/assets'
const Footer = () => {
  return (
    <div className='footer' id='footer'>
        <div className="footer-content">
            <div className="footer-content-left">
                <img src={assets.logo}/>
                <p>This venture, owned by MRKN Creations under the leadership of CEO Mansoor Khan, is designed to revolutionize the way you dine. It allows you to enjoy your favorite outside meals without ever having to leave the comfort of your home.</p>
                <div className="footer-social-icons">
                    <img src={assets.facebook_icon} alt="" />
                    <img src={assets.twitter_icon} alt="" />
                    <img src={assets.linkedin_icon} alt="" />
                </div>
            </div>


            <div className="footer-content-center">
                <h2>COMPANY</h2>
                <ul>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Delivery</li>
                    <li>Privacy policy</li>
                </ul>
            </div>
            

            <div className="footer-content-right">
                <h2>GET IN TOUCH</h2>
                <ul>
                    <li>9550971146</li>
                    <li>contact@tomato.com</li>
                </ul>
            </div>
            
        </div>
        <hr/>
        <p className='footer-copyright'>
            CopyRight © 2026 Tomato.com - All Rights Reserved.
        </p>
    </div>
  )
}

export default Footer
