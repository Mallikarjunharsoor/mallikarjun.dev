import React from 'react'
import './Nav.scss'
import DateTime from "./DateTime";

const Nav = () => {
  return (
    <nav className='navbar'>
        <div className='left'>
            <div className='appleicon'>
                <img src="public/Nav-icons/social_apple_mac_65 (1).png" alt="" />
            </div>
            <div className='navitem'>
                <p>Mallikarjun</p>
            </div>
            <div className='navitem'>
                <p>File</p>
            </div>
            <div className='navitem'>
                <p>Window</p>
            </div>
            <div className='navitem'>
                <p>Teminal</p>
            </div>

        </div>
        <div className='right'>
            <div className='wifiicon'>
                <img src="public/Nav-icons/seo-social-web-network-internet_55_icon-icons.com_61545.png" alt="" />
            </div>
            <div className='navitem'>
                <DateTime />
            </div>
        </div>
    </nav>
  )
}

export default Nav
